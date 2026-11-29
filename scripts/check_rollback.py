"""Rehearse a static release switch using two built artifacts and a private Nginx socket."""
import argparse
from http.client import HTTPConnection
from pathlib import Path
import socket
import subprocess
from tempfile import TemporaryDirectory
import time
from urllib.parse import quote, unquote

from check_routes import BASE, LEGACY_PRODUCT_SLUGS, ROOT, SITE, Page, legacy_images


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
    for file in active.rglob("index.html"):
        path = BASE + file.relative_to(active).as_posix().removesuffix("index.html")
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


def rehearse(previous, candidate, root, nginx):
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
    include "{configs}/legacy-pages.map.conf";
    server {{ {listen} default_server; server_name _; return 404; }}
    server {{ {listen}; server_name procitec.io www.procitec.io; include "{configs}/legacy-locations.conf"; }}
    server {{ {listen}; server_name procitec.in; include "{root}/apps.conf"; }}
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

        old_pages = {"/": BASE, "/applications": BASE}
        old_pages.update({f"/{name}": f"{BASE}{name}/" for name in ("platform", "support", "contact")})
        old_pages.update({f"/products/{slug}": f"{BASE}{slug}/" for slug in LEGACY_PRODUCT_SLUGS})
        for old, target in old_pages.items():
            for variant in {old, old.rstrip("/") + "/"}:
                for host in ("procitec.io", "www.procitec.io"):
                    status, headers, _ = get(sock, variant + "?campaign=test", host)
                    assert status == 301 and headers["Location"] == SITE + target + "?campaign=test", variant
        images = legacy_images((configs / "legacy-pages.map.conf").read_text())
        for old, target in images.items():
            for host in ("procitec.io", "www.procitec.io"):
                status, headers, _ = get(sock, quote(old) + "?campaign=test", host)
                assert status == 301 and headers["Location"] == SITE + target + "?campaign=test", old
            status, _, body = get(sock, target)
            assert status == 200 and body == (previous / unquote(target.removeprefix(BASE))).read_bytes(), target
        for host in ("procitec.io", "www.procitec.io", "eam.procitec.io"):
            assert get(sock, "/images/unpublished.png", host)[0] == 404, host
        assert get(sock, "/products/eam", "eam.procitec.io")[0] == 404
        status, headers, _ = get(sock, BASE + "_astro/absent.css")
        assert status == 404 and headers["Cache-Control"] == "no-cache"
        print(f"Passed A → B → A. Verified active HTML, retained asset bytes and cache headers, "
              f"{len(old_pages)} legacy pages and {len(images)} legacy images on both website hosts, and unknown URLs.")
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
