"""Rehearse a static release switch using two built artifacts and a private Nginx socket."""
import argparse
from http.client import HTTPConnection
from pathlib import Path
import socket
import subprocess
from tempfile import TemporaryDirectory
import time
from urllib.parse import quote

from check_routes import (
    APPLICATION_REDIRECTS, BASE, ROOT, SITE, Page, check_app_mount,
)


def get(sock_path, path, host="procitec.in"):
    with socket.socket(socket.AF_UNIX) as sock:
        sock.settimeout(5)
        sock.connect(str(sock_path))
        connection = HTTPConnection(host)
        connection.sock = sock
        connection.request("GET", path)
        response = connection.getresponse()
        return response.status, response.headers, response.read()


def retain_assets(release, shared):
    paths = [str(release / "_astro") + "/", str(shared) + "/"]
    subprocess.run(["rsync", "-rt", "--ignore-existing", *paths], check=True)
    manifest = subprocess.check_output(
        ["find", ".", "-type", "f", "-exec", "sha256sum", "{}", "+"], cwd=release / "_astro"
    )
    subprocess.run(["sha256sum", "-c", "-"], input=manifest, cwd=shared, check=True,
                   stdout=subprocess.PIPE)


def verify_release(sock_path, active, retained):
    has_fsm = (active / "fsm/index.html").is_file()
    for file in active.rglob("index.html"):
        path = BASE + file.relative_to(active).as_posix().removesuffix("index.html")
        if path in APPLICATION_REDIRECTS and (path != BASE + "ibm/" or has_fsm):
            continue  # These paths are handled by the server's HTTP redirects.
        status, headers, body = get(sock_path, path)
        assert status == 200 and body == file.read_bytes(), (active, path)
        assert headers["Cache-Control"] == "no-cache", path
    for release in retained:
        for file in (release / "_astro").rglob("*"):
            if file.is_file():
                path = BASE + quote(file.relative_to(release).as_posix())
                status, headers, body = get(sock_path, path)
                assert status == 200 and body == file.read_bytes(), (release, path)
                assert "immutable" in headers.get("Cache-Control", ""), path

    fsm = active / ("fsm/index.html" if has_fsm else "ibm/index.html")
    status, headers, body = get(sock_path, BASE + "fsm/?campaign=test")
    assert status == 200 and body == fsm.read_bytes(), (active, "FSM must resolve even after rollback")
    assert headers["Cache-Control"] == "no-cache"
    redirects = {BASE.rstrip("/"): BASE, BASE + "fsm": BASE + "fsm/"}
    for old, target in APPLICATION_REDIRECTS.items():
        redirects[old.rstrip("/")] = target if old != BASE + "ibm/" or has_fsm else old
        if old != BASE + "ibm/" or has_fsm:
            redirects[old] = target
    for source, target in redirects.items():
        status, headers, _ = get(sock_path, source + "?campaign=test")
        assert status == 301 and headers["Location"] == target + "?campaign=test", (active, source)
        assert get(sock_path, headers["Location"])[0] == 200, (active, source, target)
    status, headers, body = get(sock_path, BASE + "absent/")
    assert status == 404 and body == (active / "404.html").read_bytes(), active
    assert headers["Cache-Control"] == "no-cache", active
    for source in (ROOT / "static/apps").rglob("*"):
        relative = source.relative_to(ROOT / "static/apps")
        asset = active / relative
        if asset.is_file() and not source.name.startswith("."):
            status, _, body = get(sock_path, BASE + quote(relative.as_posix()))
            assert status == 200 and body == asset.read_bytes(), (active, relative)


def verify_legacy_hosts(sock_path):
    paths = ("/", "/products/eam/", "/contact", "/robots.txt", "/sitemap.xml",
             "/dashflow-og.jpg", "/images/unpublished.png", "/unknown/deep/path/")
    for host in ("procitec.io", "www.procitec.io"):
        for path in paths:
            for query in ("", "?campaign=test"):
                status, headers, _ = get(sock_path, path + query, host)
                assert (status, headers.get("Location")) == (301, SITE + BASE), (host, path, query)
    assert get(sock_path, BASE)[0] == 200
    for host in ("eam.procitec.io", "tenant.eam.procitec.io"):
        status, headers, _ = get(sock_path, "/", host)
        assert status == 204 and "Location" not in headers, host
    assert get(sock_path, "/", "other.procitec.io")[0] == 404


def rehearse(previous, candidate, root, nginx):
    # Portal artifacts contain the mountable subtree; older artifacts are apps-only.
    previous = previous / "apps" if (previous / "apps/eam/index.html").is_file() else previous
    candidate = candidate / "apps" if (candidate / "apps/eam/index.html").is_file() else candidate
    check_app_mount(candidate)
    builds = (previous, candidate)
    styles = [
        set(Page((release / "eam/index.html").read_text()).values("link", "href", rel="stylesheet"))
        for release in builds
    ]
    assert styles[0] - styles[1] and styles[1] - styles[0], "Provide two distinct EAM stylesheet builds"
    shared = root / "shared/_astro"
    shared.mkdir(parents=True)
    configs = ROOT / "ops/nginx"
    locations = (configs / "apps-location.conf").read_text()
    (root / "apps.conf").write_text(locations.replace("/var/www/procitec-apps", str(root)))
    sock = root / "http.sock"
    listen = f"listen unix:{sock}"
    config = root / "nginx.conf"
    config.write_text(f"""
daemon off;
pid "{root}/nginx.pid";
events {{}}
http {{
    access_log off;
    client_body_temp_path "{root}/body";
    proxy_temp_path "{root}/proxy";
    fastcgi_temp_path "{root}/fastcgi";
    uwsgi_temp_path "{root}/uwsgi";
    scgi_temp_path "{root}/scgi";
    server {{ {listen} default_server; server_name _; return 404; }}
    server {{ {listen}; server_name eam.procitec.io *.eam.procitec.io; return 204; }}
    server {{ {listen}; server_name procitec.io www.procitec.io; include "{configs}/legacy-locations.conf"; }}
    server {{
        {listen};
        server_name procitec.in;
        include "{root}/apps.conf";
        # Supply the corporate destinations outside this standalone application mount.
        location = / {{ return 200 "Corporate homepage"; }}
        location = /about/ {{ return 200 "Corporate about"; }}
        location = /contact/ {{ return 200 "Corporate contact"; }}
        location / {{ return 404; }}
    }}
}}
""")
    command = [nginx, "-p", str(root), "-c", str(config), "-e", "stderr"]
    subprocess.run([*command, "-t"], check=True)
    server = subprocess.Popen(command)
    try:
        for _ in range(100):
            if sock.exists() or server.poll() is not None:
                break
            time.sleep(0.05)
        retain_assets(previous, shared)
        for phase, active in enumerate((previous, candidate, previous)):
            if phase == 1:
                retain_assets(candidate, shared)
            switch = root / "next-release"
            switch.symlink_to(active, target_is_directory=True)
            switch.replace(root / "current")
            verify_release(sock, active, builds if phase else (previous,))
            verify_legacy_hosts(sock)
        status, headers, _ = get(sock, BASE + "_astro/absent.css")
        assert status == 404 and headers["Cache-Control"] == "no-cache"
        print("Passed A → B → A. Verified active HTML, FSM fallback, application redirects, retained asset bytes "
              "and cache headers, fixed redirects on both .io website hosts and EAM host isolation.")
    finally:
        server.terminate()
        server.wait(timeout=5)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("previous", type=Path)
    parser.add_argument("candidate", type=Path)
    parser.add_argument("--nginx", default="nginx", help="Nginx executable (default: nginx on PATH)")
    args = parser.parse_args()
    with TemporaryDirectory(prefix="apps-qa-") as folder:
        rehearse(args.previous.resolve(), args.candidate.resolve(), Path(folder), args.nginx)
