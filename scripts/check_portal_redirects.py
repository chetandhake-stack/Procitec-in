"""Exercise the corporate Nginx rules against a built portal using a private socket."""
import argparse
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import time
from urllib.parse import urlsplit

from check_rollback import get
from check_routes import DIST, ROOT, Page


def wordpress_blog_redirects():
    maps = (ROOT / "ops/nginx/portal-redirect-maps.conf").read_text()
    block = maps.split("map $uri $procitec_wordpress_blog_redirect {\n", 1)[1].split("\n}", 1)[0]
    redirects = {}
    for line in block.splitlines():
        if not line.lstrip().startswith("~"):
            continue
        pattern, location = line.split()
        assert pattern.startswith("~^/blog") and pattern.endswith("/?$"), line
        assert location.startswith("/enghub/guides/") and location.endswith("$is_args$args;"), line
        source = pattern.removeprefix("~^").removesuffix("/?$")
        assert source not in redirects, source
        redirects[source] = location.removesuffix("$is_args$args;")
    return redirects


def check(sock):
    def redirect(source, destination):
        status, headers, _ = get(sock, source)
        assert (status, headers.get("Location")) == (301, destination), (source, status, headers.get("Location"), destination)
        target = urlsplit(destination)
        status, _, body = get(sock, target.path + ("?" + target.query if target.query else ""))
        assert status == 200, (source, destination, status)
        if target.fragment:
            assert f'id="{target.fragment}"'.encode() in body, (source, destination)

    wordpress_products = {
        "/enterprise-asset-manager": "/apps/eam/",
        "/enterprise-asset-manager/eam-pricing": "/apps/eam/pricing/",
        "/enterprise-asset-manager/asset": "/apps/eam/asset-management/",
        "/enterprise-asset-manager/work-order": "/apps/eam/maintenance-inspections/",
        "/enterprise-asset-manager/report": "/apps/eam/readings-reporting/",
        "/energy-management-system": "/apps/ems/",
    }
    for source, target in (
        ("/blog/", "/enghub/guides/"),
        ("/blog/what-causes-arc-flash/", "/enghub/guides/switchgear-arc-flash-causes/"),
        ("/blog/what-causes-arc-flash-2/", "/enghub/guides/arc-flash-causes/"),
        ("/blog/category/safety/", "/enghub/guides/categories/safety/"),
        ("/blog/tag/safety/", "/enghub/guides/tags/original/safety/"),
    ):
        redirect(source, target)

    wordpress = wordpress_products | wordpress_blog_redirects()
    for source, target in wordpress.items():
        for spelling in (source, source + "/"):
            for query in ("", "?utm_source=chatgpt.com&ref=a%26b"):
                redirect(spelling + query, target + query)
    assert get(sock, "/enterprise-asset-manager/no-such-page/")[0] == 404
    assert get(sock, "/energy-management-system/uses-case/")[0] == 404

    count = 0
    for section in ("apps", "guides", "knowledge", "tools"):
        for page in (DIST / section).rglob("index.html"):
            head = page.read_text().partition("</head>")[0]
            refresh = Page(head).values("meta", "content", **{"http-equiv": "refresh"})
            if not refresh:
                continue
            path = "/" + page.parent.relative_to(DIST).as_posix()
            target, mark, fragment = refresh[0].removeprefix("0;url=").partition("#")
            for spelling in (path, path + "/"):
                redirect(spelling + "?campaign=test", target + "?campaign=test" + mark + fragment)
            count += 1

    topics = json.loads((ROOT / "src/lib/content/legacy-guide-topics.json").read_text())
    for tag, dest in topics.items():
        path, mark, fragment = dest.partition("#")
        for query, retained in (
            (f"tag={tag}", ""),
            (f"tag={tag}&ref=log", "?ref=log"),
            (f"ref=log&tag={tag}", "?ref=log"),
            (f"ref=a%26b&tag={tag}&ref=c", "?ref=a%26b&ref=c"),
        ):
            redirect("/guides/?" + query, path + retained + mark + fragment)
    redirect("/guides?tag=unknown&ref=log", "/enghub/guides/?tag=unknown&ref=log")
    redirect("/knowledge/?ref=log&tag=electrical-safety", "/enghub/guides/categories/safety/?ref=log")
    redirect("/guides/?tag&tag=electrical-safety", "/enghub/guides/?tag&tag=electrical-safety")
    redirect("/guides/?%74ag=electrical-safety&tag=asset-records",
             "/enghub/guides/?%74ag=electrical-safety&tag=asset-records")
    redirect("/guides/?tag=asset-records&tag=electrical-safety",
             "/enghub/guides/?tag=asset-records&tag=electrical-safety")
    assert b'id="topics-heading"' in get(sock, "/enghub/guides/")[2]
    for path in (
        "/guides/no-such-guide/", "/knowledge/no-such-guide/", "/tools/no-such-tool/", "/guides/review/",
        "/blog/no-such-post/?ref=test", "/blog/category/social/", "/blog/maintenance-becomes-intelligence/",
        "/blog/tag/no-such-tag/", "/blog/page/2/",
    ):
        assert get(sock, path)[0] == 404, path
    print(f"Verified both URL spellings for {count + len(wordpress)} legacy routes "
          f"and all {len(topics)} saved tag selections.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--nginx", default="nginx")
    args = parser.parse_args()
    with TemporaryDirectory(prefix="portal-redirects-") as folder:
        root = Path(folder)
        sock = root / "http.sock"
        config = root / "nginx.conf"
        snippets = ROOT / "ops/nginx"
        config.write_text(f"""
daemon off;
master_process off;
pid "{root}/nginx.pid";
error_log stderr crit;
events {{}}
http {{
    access_log off;
    client_body_temp_path "{root}/client";
    proxy_temp_path "{root}/proxy";
    fastcgi_temp_path "{root}/fastcgi";
    uwsgi_temp_path "{root}/uwsgi";
    scgi_temp_path "{root}/scgi";
    include "{snippets}/portal-redirect-maps.conf";
    server {{
        listen unix:{sock};
        server_name procitec.in;
        absolute_redirect off;
        root "{DIST}";
        include "{snippets}/portal-redirects.conf";
        location / {{ try_files $uri $uri/ =404; }}
    }}
}}
""")
        command = [args.nginx, "-p", folder, "-c", str(config), "-e", "stderr"]
        subprocess.run([*command, "-t"], check=True)
        server = subprocess.Popen(command)
        try:
            for _ in range(100):
                if sock.exists() or server.poll() is not None:
                    break
                time.sleep(0.05)
            check(sock)
        finally:
            server.terminate()
            server.wait(timeout=5)
