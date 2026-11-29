"""Check the published HTML, sitemap and proposed legacy route map offline."""
from html.parser import HTMLParser
from pathlib import Path
import json
import re
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
SITE = "https://procitec.in"
BASE = "/apps/"
LEGACY_PRODUCT_SLUGS = ("eam", "ems", "ibm", "dashflow")


def legacy_images(rules):
    return dict(re.findall(r'^[ \t]*"?(/[^";\n]+?\.(?:jpg|png|svg))"?[ \t]+(/apps/\S+);$', rules, re.M))


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.tags = []
        self.json_ld = []
        self.in_json_ld = False
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs))
        if tag == "script":
            self.in_json_ld = attrs.get("type") == "application/ld+json"

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_json_ld = False

    def handle_data(self, data):
        if self.in_json_ld:
            self.json_ld.append(json.loads(data))

    def values(self, tag, attr, **match):
        return [attrs.get(attr) for name, attrs in self.tags
                if name == tag and all(attrs.get(k) == v for k, v in match.items())]


def check_product_schema(page, url):
    nodes = [node for document in page.json_ld for node in document["@graph"]]
    apps = [node for node in nodes if node.get("@type") == "SoftwareApplication"]
    assert len(apps) == 1 and apps[0].get("url") == url, f"{url}: missing or incorrect SoftwareApplication"
    faqs = [node for node in nodes if node.get("@type") == "FAQPage"]
    assert len(faqs) == 1 and faqs[0].get("mainEntity"), f"{url}: missing or empty FAQPage"
    for question in faqs[0]["mainEntity"]:
        answer = question.get("acceptedAnswer", {})
        assert question.get("@type") == "Question" and question.get("name"), f"{url}: invalid FAQ question"
        assert answer.get("@type") == "Answer" and answer.get("text"), f"{url}: invalid FAQ answer"


def check_social_images(page, url):
    for tag, images in [
        ("og:image", page.values("meta", "content", property="og:image")),
        ("twitter:image", page.values("meta", "content", name="twitter:image")),
    ]:
        if url == SITE + BASE + "dashflow/":
            assert images == [SITE + BASE + "dashflow-og.jpg"], f"{url}: missing or incorrect {tag}"
        for image in images:
            target = urlsplit(image)
            assert target.scheme == "https" and target.hostname, f"{url}: invalid {tag}: {image}"
            if target.hostname == "procitec.in":
                assert target.path.startswith(BASE), f"{url}: {tag} outside {BASE}: {image}"
                file = DIST / unquote(target.path.removeprefix(BASE))
                assert file.is_file() and file.stat().st_size, f"{url}: missing {tag} file: {image}"


def check():
    sitemap = ElementTree.parse(DIST / "sitemap.xml")
    urls = [entry.text for entry in sitemap.findall("{*}url/{*}loc")]
    expected_urls = {SITE + BASE + "/".join(file.relative_to(DIST).parts[:-1])
                     for file in DIST.rglob("index.html")}
    assert len(urls) == len(set(urls)), "Duplicate sitemap entry"
    assert set(urls) == {url.rstrip("/") + "/" for url in expected_urls}, "Sitemap differs from output"
    pages = {}
    # All other published pages come from the product route [slug].astro.
    non_product_paths = {BASE, BASE + "platform/", BASE + "support/", BASE + "contact/"}
    for url in urls:
        path = urlsplit(url).path
        assert url.startswith(SITE + BASE) and path.endswith("/"), url
        html = (DIST / path.removeprefix(BASE) / "index.html").read_text()
        page = pages[path] = Page(html)
        assert page.values("link", "href", rel="canonical") == [url], url
        assert page.values("meta", "content", property="og:url") == [url], url
        assert len(page.values("h1", "id")) == 1, url
        assert page.values("meta", "content", name="description")[0], url
        assert 'name="robots" content="noindex"' not in html, url
        if path not in non_product_paths:
            check_product_schema(page, url)
        else:
            for document in page.json_ld:
                assert any(node.get("url") == url for node in document["@graph"]), url
        check_social_images(page, url)
    for path, page in pages.items():
        refs = page.values("a", "href") + page.values("link", "href") + page.values("img", "src")
        refs += [src for src in page.values("script", "src") if src]
        for srcset in page.values("img", "srcset"):
            if srcset:
                refs += [item.strip().split()[0] for item in srcset.split(",")]
        for ref in refs:
            target = urlsplit(urljoin(SITE + path, ref))
            assert target.hostname != "procitec.io", (path, ref)
            if target.hostname != "procitec.in" or ref == SITE or ref == SITE + "/":
                continue
            dest = target.path
            assert dest.startswith(BASE), (path, ref)
            if dest in pages:
                if target.fragment:
                    assert any(attrs.get("id") == target.fragment for _, attrs in pages[dest].tags), (path, ref)
            else:
                assert (DIST / unquote(dest.removeprefix(BASE))).is_file(), (path, ref)
    rules = (ROOT / "ops/nginx/legacy-pages.map.conf").read_text()
    for old, new in [("/", ""), ("/applications", ""), ("/platform", "platform"),
                     ("/support", "support"), ("/contact", "contact"),
                     *((f"/products/{slug}", slug) for slug in LEGACY_PRODUCT_SLUGS)]:
        expected = BASE + (new + "/" if new else "")
        for variant in {old, old.rstrip("/") + "/"}:
            matches = [dest for pattern, dest in re.findall(r"^\s*(\S+)\s+(/apps/[^;]*);$", rules, re.M)
                       if (re.fullmatch(pattern[1:], variant) if pattern.startswith("~") else pattern == variant)]
            assert matches == [expected] and expected in pages, (variant, matches)
    assets = legacy_images(rules)
    for required in ("/dashflow-og.jpg", "/dashflow-hero.png", "/icons/Procitec Logo.svg"):
        assert required in assets, f"Missing legacy asset mapping: {required}"
    for old, target in assets.items():
        file = DIST / unquote(target.removeprefix(BASE))
        assert file.is_file() and file.stat().st_size, f"Missing legacy target: {old} -> {target}"
    assert (DIST / "404.html").is_file()
    print(f"Verified {len(pages)} pages, product and FAQ schema, social images, sitemap, "
          f"internal links, anchors, assets, legacy page mappings and {len(assets)} legacy images.")


if __name__ == "__main__":
    check()
