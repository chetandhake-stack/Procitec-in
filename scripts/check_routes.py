"""Check the published HTML, sitemap and website redirect configuration offline."""
import argparse
from html import unescape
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
PRODUCT_NAMES = {name.lower(): name for name in ("EAM", "EMS", "FSM", "DashFlow")}
SHIFT_ENERGY_TOOL_PATHS = {
    "/enghub/tools/energy-consumption-calculator/",
    "/enghub/tools/shift-energy-comparison/",
    "/enghub/tools/electricity-cost-estimator/",
    "/enghub/tools/peak-demand-calculator/",
}
TOOL_PATHS = SHIFT_ENERGY_TOOL_PATHS | {"/enghub/tools/compressed-air-leak-cost-estimator/"}
ENGHUB_DIRECTORIES = ["/enghub/guides/", "/enghub/tools/", "/enghub/insights/", "/enghub/resources/"]
CORPORATE_PATHS = {"/", "/about/", "/contact/", "/enghub/", *ENGHUB_DIRECTORIES} | TOOL_PATHS
APPLICATION_PATHS = {BASE, *(f"{BASE}{slug}/" for slug in PRODUCT_NAMES)}
APPLICATION_REDIRECTS = json.loads((ROOT / "src/lib/content/legacy-app-paths.json").read_text())
CORPORATE_DESTINATIONS = {"/", "/about/", "/contact/"}
EAM_PRICING = "/apps/eam/pricing/"
FSM_PRICING = "/apps/fsm/pricing/"
EAM_TOPICS = {
    "/apps/eam/asset-management/": "Asset records & relationships",
    "/apps/eam/maintenance-inspections/": "Maintenance & inspections",
    "/apps/eam/readings-reporting/": "Equipment readings & reporting",
    "/apps/eam/applications/": "Applications, industries & teams",
}
EAM_CONTENT_PATHS = {"/apps/eam/", *EAM_TOPICS}
PAGE_COLOR_THEMES = {
    **dict.fromkeys(EAM_TOPICS, "eam"),
    "/": "corporate",
    "/about/": "corporate",
    "/contact/": "corporate",
    "/apps/eam/": "eam",
    EAM_PRICING: "eam",
    FSM_PRICING: "fsm",
    "/apps/ems/": "ems",
    "/apps/fsm/": "fsm",
    "/apps/dashflow/": "dashflow",
}


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.tags = []
        self.json_ld = []
        self.in_json_ld = False
        self.cards = []
        self.card_links = None
        self.in_main = False
        self.main_links = []
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs))
        if tag == "main":
            self.in_main = True
        elif tag == "a" and self.in_main:
            self.main_links.append(attrs.get("href"))
        if tag == "article":
            self.card_links = []
            self.cards.append(self.card_links)
        elif tag == "a" and self.card_links is not None:
            self.card_links.append(attrs)
        if tag == "script":
            self.in_json_ld = attrs.get("type") == "application/ld+json"

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False
        if tag == "article":
            self.card_links = None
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
    app, = [node for node in nodes if node.get("@type") in ("SoftwareApplication", "WebApplication")]
    slug = url.rstrip("/").rsplit("/", 1)[1]
    assert app["@type"] == ("SoftwareApplication" if slug == "dashflow" else "WebApplication"), url
    assert app["@id"] == url + "#software" and app["url"] == url, url
    assert app["name"] == "Procitec " + PRODUCT_NAMES[slug], url
    assert app["publisher"] == {"@id": SITE + "/#organization"}, url
    assert [app["image"]] == page.values("meta", "content", property="og:image"), url
    assert [app["description"]] == page.values("meta", "content", name="description"), url
    if slug == "dashflow":
        assert app.get("softwareRequirements") == "Google Chrome" and "operatingSystem" not in app, url
    if slug == "ems":
        assert app["creativeWorkStatus"] == "Coming Soon" and "offers" not in app and "downloadUrl" not in app, url
        assert app["featureList"] and all(feature.startswith("Planned: ") for feature in app["featureList"]), url
    check_app_breadcrumbs(page, url, (PRODUCT_NAMES[slug], url))
    faqs = [node for node in nodes if node.get("@type") == "FAQPage"]
    assert len(faqs) == 1 and faqs[0].get("mainEntity"), f"{url}: missing or empty FAQPage"
    for question in faqs[0]["mainEntity"]:
        answer = question.get("acceptedAnswer", {})
        assert question.get("@type") == "Question" and question.get("name"), f"{url}: invalid FAQ question"
        assert answer.get("@type") == "Answer" and answer.get("text"), f"{url}: invalid FAQ answer"


def check_app_breadcrumbs(page, url, *descendants):
    expected = [("Home", SITE + "/"), ("Applications", SITE + BASE), *descendants]
    trails = [node for doc in page.json_ld for node in doc["@graph"] if node.get("@type") == "BreadcrumbList"]
    assert len(trails) == 1, f"{url}: expected one breadcrumb trail"
    items = trails[0]["itemListElement"]
    assert [(item["@type"], item["position"], item["name"], item["item"]) for item in items] == [
        ("ListItem", position, name, target) for position, (name, target) in enumerate(expected, start=1)
    ], f"{url}: incorrect breadcrumb hierarchy"


def check_directory_schema(page):
    nodes = [node for doc in page.json_ld for node in doc["@graph"]]
    collection, = [node for node in nodes if node["@type"] == "CollectionPage"]
    trail, = [node for node in nodes if node["@type"] == "BreadcrumbList"]
    assert collection["url"] == SITE + BASE and collection["breadcrumb"] == {"@id": trail["@id"]}
    assert collection["isPartOf"] == {"@id": SITE + "/#website"}
    listing = collection["mainEntity"]
    assert listing["@type"] == "ItemList"
    cards = [slug for slug in page.values("div", "data-color-theme") if slug]
    assert set(cards) == set(PRODUCT_NAMES) and len(cards) == len(PRODUCT_NAMES)
    assert len(listing["itemListElement"]) == len(cards)
    for position, (entry, slug) in enumerate(zip(listing["itemListElement"], cards), 1):
        url = SITE + BASE + slug + "/"
        assert entry["@type"] == "ListItem" and entry["position"] == position, slug
        assert entry["item"]["name"] == "Procitec " + PRODUCT_NAMES[slug], slug
        assert entry["item"]["url"] == url and entry["item"]["@id"] == url + "#software", slug


def shared_header_and_footer(html, path):
    before_main, _, _ = html.partition("<main")
    after_main = html.rpartition("</main>")[2]
    headers = re.findall(r"<header\b.*?</header>", before_main, re.S)
    assert len(headers) == 1, f"{path}: expected one site header before main"
    assert after_main.count("<footer") == after_main.count("</footer>") == 1, f"{path}: expected one site footer after main"
    # The current link follows the route. The copyright strip belongs to the footer.
    header = re.sub(r' aria-current="(?:page|location)"', "", headers[0])
    return header, after_main.split("</footer>", 1)[0]


def check_error_documents(shared_layout):
    for path in ("404.html", "apps/404.html"):
        html = (DIST / path).read_text()
        assert shared_header_and_footer(html, path) == shared_layout, f"{path}: header or footer differs from the homepage"
        page = Page(html)
        assert page.values("meta", "content", name="robots") == ["noindex"], path
        links = page.values("a", "href")
        if path == "404.html":
            assert "/" in links, "Portal 404 must offer a way home"
            continue
        assert BASE in links, "Application 404 must link to the directory"
        assets = page.values("img", "src") + page.values("link", "href") + page.values("script", "src")
        for ref in filter(None, links + assets):
            target = urlsplit(urljoin(SITE + "/" + path, ref))
            if target.hostname == "procitec.in":
                if ref in assets:
                    assert target.path.startswith(BASE), f"Application 404 requires an asset outside its mount: {ref}"
                file = DIST / unquote(target.path.lstrip("/"))
                if target.path.endswith("/"):
                    file = file / "index.html"
                assert file.is_file(), f"Missing application 404 target: {ref}"


def check_social_images(page, url):
    for tag, images in [
        ("og:image", page.values("meta", "content", property="og:image")),
        ("twitter:image", page.values("meta", "content", name="twitter:image")),
    ]:
        if url in (SITE + "/", SITE + BASE, SITE + BASE + "eam/", SITE + BASE + "ems/"):
            assert len(images) == 1, f"{url}: missing or duplicate {tag}"
        if url == SITE + BASE + "dashflow/":
            assert images == [SITE + BASE + "dashflow-og.png"], f"{url}: missing or incorrect {tag}"
        for image in images:
            target = urlsplit(image)
            assert target.scheme == "https" and target.hostname, f"{url}: invalid {tag}: {image}"
            if target.hostname == "procitec.in":
                file = DIST / unquote(target.path.lstrip("/"))
                assert file.is_file() and file.stat().st_size, f"{url}: missing {tag} file: {image}"


def check_open_graph_titles(output):
    brand_labels = {"procitec", *("procitec " + slug for slug in PRODUCT_NAMES)}
    checked = 0
    for file in sorted(output.rglob("*.html")):
        path = "/" + file.relative_to(output).as_posix().removesuffix("index.html")
        head = Page(file.read_text().partition("</head>")[0])
        titles = head.values("meta", "content", property="og:title")
        if not titles and head.values("meta", "content", **{"http-equiv": "refresh"}):
            continue
        assert len(titles) == 1 and titles[0], f"{path}: expected exactly one nonempty og:title, got {titles}"
        product = PRODUCT_NAMES.get(path.removeprefix(BASE).split("/")[0]) if path.startswith(BASE) else None
        expected = f"Procitec {product}" if product else "Procitec"
        text, separator, suffix = titles[0].rpartition(" | ")
        assert separator and text.strip() and suffix == expected, f"{path}: expected ' | {expected}' at the end of {titles[0]!r}"
        assert not any(part.strip().casefold() in brand_labels for part in text.split("|")[1:]), (
            f"{path}: repeated brand suffix in og:title {titles[0]!r}"
        )
        checked += 1
    assert checked, f"{output}: no pages with Open Graph titles to check"
    print(f"Verified Open Graph title suffixes on {checked} pages in {output}.")


def sitemap_urls(file):
    sitemap = ElementTree.parse(file)
    urls = [entry.text for entry in sitemap.findall("{*}url/{*}loc")]
    assert len(urls) == len(set(urls)), f"Duplicate sitemap entry in {file}"
    return set(urls)


def check_ems_overview(page):
    """Keep the full feature index, numeric examples and shared hero artwork available in both builds."""
    ids = [value for value in page.values("section", "id") if value]
    features = [value for value in ids if value.startswith("feature-")]
    assert len(features) == len(set(features)) == 16, "Expected the 16 EMS feature sections"
    assert all("#" + value in page.main_links for value in features), "Missing EMS feature index destination"
    assert page.values("nav", "id", **{"aria-label": "EMS navigation"}) == ["ems-navigation"]
    assert len(page.values("button", "aria-label", **{"aria-haspopup": "dialog"})) == 3, "Missing EMS chart detail"
    hero_srcsets = page.values("img", "srcset", fetchpriority="high")
    assert len(hero_srcsets) == 1 and hero_srcsets[0], "Expected one responsive EMS hero"
    assert all("hero-desktop." in candidate for candidate in hero_srcsets[0].split(",")), "Expected the same EMS artwork at every size"
    assert not any("hero-mobile" in (srcset or "") for srcset in page.values("source", "srcset")), "Unexpected mobile hero override"
    share_images = page.values("meta", "content", property="og:image")
    assert len(share_images) == 1 and Path(urlsplit(share_images[0]).path).name.startswith("hero-desktop."), "Expected the EMS hero in the Open Graph card"
    assert page.values("meta", "content", name="twitter:image") == share_images, "Expected the EMS hero in the X card"
    for tag, expected in (("og:image:type", "image/jpeg"), ("og:image:width", "1200"), ("og:image:height", "630")):
        assert page.values("meta", "content", property=tag) == [expected], f"Expected EMS {tag} to be {expected}"


def check_app_mount(mount):
    paths = APPLICATION_PATHS | {EAM_PRICING, FSM_PRICING, *EAM_TOPICS}
    assert sitemap_urls(mount / "sitemap.xml") == {SITE + path for path in paths}
    pages = {path: Page((mount / path.removeprefix(BASE) / "index.html").read_text()) for path in paths}
    pages[BASE + "404.html"] = Page((mount / "404.html").read_text())
    check_ems_overview(pages[BASE + "ems/"])
    assert BASE in pages[BASE + "404.html"].values("a", "href")
    contact = "mailto:connect@procitec.in?subject=Procitec%20application%20enquiry"
    for path in (BASE, BASE + "ems/", BASE + "fsm/", BASE + "dashflow/"):
        assert contact in pages[path].main_links, (path, "Missing application enquiry email")
    for path, page in pages.items():
        links = page.values("a", "href")
        assets = (page.values("img", "src") + page.values("script", "src") +
                  page.values("link", "href") + page.values("use", "href"))
        for srcset in page.values("img", "srcset") + page.values("source", "srcset"):
            if srcset:
                assets += [item.strip().split()[0] for item in srcset.split(",")]
        for ref in filter(None, links + assets):
            target = urlsplit(urljoin(SITE + path, ref))
            if target.hostname != "procitec.in":
                continue
            if ref in links and target.path in CORPORATE_DESTINATIONS:
                assert not target.fragment, (path, ref, "Corporate link depends on a portal anchor")
                continue
            assert target.path.startswith(BASE), (path, ref, "Outside the application mount")
            candidate = mount / unquote(target.path.removeprefix(BASE))
            if target.path.endswith("/"):
                candidate /= "index.html"
            assert candidate.is_file(), (path, ref, "Missing application mount target")
            if ref in links and target.fragment and target.path in pages:
                assert any(attrs.get("id") == target.fragment for _, attrs in pages[target.path].tags), (path, ref)
    for old, target in APPLICATION_REDIRECTS.items():
        assert_static_redirect(mount / old.removeprefix(BASE) / "index.html", target)
    print(f"Verified the standalone application mount, {len(paths)} pages, its 404, redirects and enquiry links.")


def assert_static_redirect(file, target):
    page = Page(file.read_text())
    assert page.values("meta", "content", **{"http-equiv": "refresh"}) == [f"0;url={target}"], file
    assert page.values("meta", "content", name="robots") == ["noindex"], file
    assert page.values("link", "href", rel="canonical") == [SITE + target], file
    assert page.values("a", "href") == [target], file
    assert page.values("link", "href", rel="stylesheet"), f"{file}: unstyled fallback link"


def check_chart_colors():
    palette = {"none", "#212121", "#43464c", "#70757a", "#ffffff", "#fdfdfd",
               "#fcfcfc", "#dedede", "#b4b4b4", "#e1511b"}
    for name in ("ieee519-current-comparison", "pf-current-distortion",
                 "voltage-dip-duration", "voltage-harmonic-spectrum"):
        chart = ElementTree.parse(DIST / "media/figures" / (name + ".svg"))
        paints = set()
        for element in chart.iter():
            paints.update(element.attrib[k].lower() for k in ("fill", "stroke") if k in element.attrib)
            css = element.get("style", "")
            if element.tag == "{http://www.w3.org/2000/svg}style":
                css += element.text or ""
            paints.update(value.strip().lower() for value in
                          re.findall(r"(?:^|[;{])\s*(?:fill|stroke)\s*:\s*([^;}]+)", css))
        assert paints <= palette and "#e1511b" in paints, (name, paints)


def check_guide_categories(pages, article_paths, category_paths, result_paths):
    categories = {}
    members = {}
    for path in article_paths:
        article = next(node for doc in pages[path].json_ld for node in doc["@graph"] if node["@type"] == "TechArticle")
        labels = [part.strip() for part in article["articleSection"].split("·")]
        slugs = [re.sub(r"[^a-z0-9]+", "-", part.lower()).strip("-") for part in labels]
        paths = ["/enghub/guides/categories/" + "/".join(slugs[:i + 1]) + "/" for i in range(len(slugs))]
        categories[path] = paths
        for group in paths:
            members.setdefault(group, set()).add(path)
    parents = {parts[0] for parts in categories.values()}
    expected_pages = parents | {group for group, articles in members.items() if len(articles) > 1}
    assert category_paths == expected_pages, "Incorrect category or subcategory routes"
    for path in category_paths:
        assert sorted(pages[path].values("a", "href", rel="bookmark")) == sorted(members[path]), (path, "Incorrect category articles")
    for path in result_paths | category_paths:
        for card in pages[path].cards:
            article, = [link["href"] for link in card if link.get("rel") == "bookmark"]
            expected = [group if group in category_paths else article for group in categories[article]]
            links = [link["href"] for link in card if link.get("rel") != "bookmark"]
            assert links == expected, (path, article, "Incorrect category links on card")


def check():
    assert_static_redirect(DIST / "3xx.html", "/")
    check_chart_colors()
    urls = sitemap_urls(DIST / "sitemap.xml")
    output_paths = {"/" + file.relative_to(DIST).as_posix().removesuffix("index.html")
                    for file in DIST.rglob("index.html")}
    moved_resources = {path.removeprefix("/enghub"): path for path in output_paths
                       if path.startswith(("/enghub/guides/", "/enghub/tools/"))}
    knowledge_redirects = {path.replace("/enghub/guides/", "/knowledge/", 1): path for path in output_paths
                           if re.fullmatch(r"/enghub/guides/(?:[^/]+/)?", path)}
    former_slugs = json.loads((ROOT / "src/lib/content/legacy-guide-topics.json").read_text())
    former_topics = {f"/guides/tags/{slug}/": target for slug, target in former_slugs.items()}
    former_topics["/guides/topics/"] = "/enghub/guides/#categories-heading"
    redirects = moved_resources | knowledge_redirects | former_topics | APPLICATION_REDIRECTS
    for old, target in redirects.items():
        assert old in output_paths, f"Missing redirect: {old}"
        assert_static_redirect(DIST / old.lstrip("/") / "index.html", target)
    old_guides = (DIST / "guides/index.html").read_text()
    assert "<noscript><meta http-equiv=" in old_guides and Page(old_guides).values("script", "type") == ["module"]
    expected_urls = {SITE + path for path in output_paths - redirects.keys()}
    assert urls == expected_urls, "Portal sitemap differs from output"
    paths = {urlsplit(url).path for url in urls}
    article_paths = {path for path in paths if re.fullmatch(r"/enghub/guides/[^/]+/", path)} - CORPORATE_PATHS
    original_paths = {path for path in paths if re.fullmatch(r"/enghub/guides/tags/original/[a-z0-9-]+/", path)}
    category_paths = {path for path in paths if re.fullmatch(r"/enghub/guides/categories/[a-z0-9-]+/(?:[a-z0-9-]+/)?", path)}
    assert paths == CORPORATE_PATHS | APPLICATION_PATHS | {EAM_PRICING, FSM_PRICING, *EAM_TOPICS} | article_paths | original_paths | category_paths, "Unexpected or missing portal route"
    assert sitemap_urls(DIST / "apps/sitemap.xml") == {url for url in urls if url.startswith(SITE + BASE)}, "Application sitemap differs from output"
    site_logo = "/apps/icons/Procitec%20Logo.svg"
    logo_svg = ElementTree.parse(DIST / unquote(site_logo.lstrip("/")))
    assert logo_svg.find(".//*[@id='procitec-mark']") is not None, "Missing shared logo artwork"
    shared_layout = shared_header_and_footer((DIST / "index.html").read_text(), "/")
    pages = {}
    title_owners = {}
    description_owners = {}
    for url in urls:
        path = urlsplit(url).path
        assert url.startswith(SITE + "/") and path.endswith("/"), url
        html = (DIST / path.lstrip("/") / "index.html").read_text()
        assert shared_header_and_footer(html, path) == shared_layout, f"{path}: header or footer differs from the homepage"
        page = pages[path] = Page(html)
        resource = path.startswith("/enghub/")
        themed_elements = [name for name, attrs in page.tags if "data-resource-theme" in attrs]
        assert themed_elements == (["main"] if resource else []), path
        scopes = [(name, attrs["data-color-theme"]) for name, attrs in page.tags if "data-color-theme" in attrs]
        if path == BASE:
            workflow_slugs = ("eam", "fsm", "ems", "dashflow")
            assert scopes == [
                *(("section", slug) for slug in workflow_slugs),
                *(("div", slug) for slug in PRODUCT_NAMES),
            ], path
            workflow_links = [f"{BASE}{slug}/" for slug in workflow_slugs]
            assert page.main_links[:len(workflow_links)] == workflow_links, "Incorrect directory workflow links"
        else:
            assert scopes == ([("main", PAGE_COLOR_THEMES[path])] if path in PAGE_COLOR_THEMES else []), path
        favicon = "/apps/icons/procitec-monochrome.svg" if resource else site_logo
        assert page.values("link", "href", rel="icon") == [favicon], path
        assert page.values("use", "href").count(site_logo + "#procitec-mark") == 2, path
        assert page.values("link", "href", rel="canonical") == [url], url
        assert page.values("meta", "content", property="og:url") == [url], url
        assert len(page.values("h1", "id")) == 1, url
        titles = re.findall(r"<title>(.*?)</title>", html.partition("</head>")[0], re.S)
        for label, values, owners in (
            ("title", [unescape(title) for title in titles], title_owners),
            ("meta description", page.values("meta", "content", name="description"), description_owners),
        ):
            assert len(values) == 1 and values[0] and values[0].strip(), f"{url}: expected one nonempty {label}"
            key = " ".join(values[0].split()).casefold()
            assert key not in owners, f"Duplicate {label}: {owners.get(key)} and {url}"
            owners[key] = url
        assert 'name="robots" content="noindex"' not in html, url
        for mode in ("desktop", "mobile"):
            panel = f"{mode}-enghub-links"
            assert page.values("button", "aria-controls", **{"aria-controls": panel, "aria-label": "EngHub submenu"}) == [panel], path
            assert page.values("div", "id", id=panel) == [panel], path
        if resource:
            active = "page" if path == "/enghub/" else "location"
            assert page.values("a", "aria-current", href="/enghub/", **{"aria-current": active}) == [active, active], path
        if path == "/enghub/":
            assert page.main_links == ENGHUB_DIRECTORIES, "Incorrect EngHub card destinations"
        if path in ENGHUB_DIRECTORIES:
            assert page.main_links.count("/enghub/") == 1, (path, "Missing link back to EngHub")
        if path in {"/enghub/insights/", "/enghub/resources/"}:
            assert article_paths.intersection(page.main_links), (path, "Missing published guide links")
        if path == "/":
            nodes = [node for document in page.json_ld for node in document["@graph"]]
            company, = [node for node in nodes if node["@type"] == "Organization"]
            website, = [node for node in nodes if node["@type"] == "WebSite"]
            assert company["url"] == website["url"] == url and company["@id"] == url + "#organization"
            assert website["@id"] == url + "#website" and website["publisher"] == {"@id": company["@id"]}
            assert company["name"] == website["name"] == "Procitec" and company["legalName"] in html
            assert "tel:" + company["telephone"] in page.values("a", "href")
            assert "mailto:" + company["email"] in page.values("a", "href")
            assert company["address"]["@type"] == "PostalAddress" and company["address"]["addressCountry"] == "IN"
            assert {BASE, BASE + "eam/"} <= set(page.values("a", "href")), "Missing homepage application links"
        elif path in article_paths:
            nodes = [node for document in page.json_ld for node in document["@graph"]]
            assert any(node.get("@type") == "TechArticle" and node.get("url") == url for node in nodes), url
            trail, = [node["itemListElement"] for node in nodes if node["@type"] == "BreadcrumbList"]
            assert [entry["item"] for entry in trail] == [SITE + "/", SITE + "/enghub/", SITE + "/enghub/guides/", url], url
        elif path == BASE:
            check_directory_schema(page)
            check_app_breadcrumbs(page, url)
            assert APPLICATION_PATHS <= set(page.values("a", "href")), "Missing application directory links"
        elif path in (EAM_PRICING, FSM_PRICING):
            product_path = path.removesuffix("pricing/")
            product_name = product_path.strip("/").split("/")[-1].upper()
            check_app_breadcrumbs(page, url, (product_name, SITE + product_path), ("Pricing", url))
            assert product_path in page.main_links, f"Pricing must link back to {product_name}"
        elif path in EAM_TOPICS:
            check_app_breadcrumbs(page, url, ("EAM", SITE + "/apps/eam/"), (EAM_TOPICS[path], url))
            questions = [node for doc in page.json_ld for node in doc["@graph"] if node.get("@type") == "FAQPage"]
            assert len(questions) == 1 and questions[0]["mainEntity"], (path, "Missing topic FAQs")
        elif path.startswith(BASE):
            check_product_schema(page, url)
            if path == "/apps/ems/":
                check_ems_overview(page)
            if path == "/apps/fsm/":
                image_extensions = (".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg")
                assert not any(urlsplit(href).path.lower().endswith(image_extensions) for href in page.main_links), "FSM images must display inline without full-size links"
        else:
            for document in page.json_ld:
                assert any(node.get("url") == url for node in document["@graph"]), url
        if path == "/apps/eam/":
            destinations = [urlsplit(href).path for href in page.main_links]
            topic_links = [dest for dest in destinations if dest in EAM_TOPICS]
            assert sorted(topic_links) == sorted(EAM_TOPICS), "Expected exactly one homepage link per EAM topic"
        eam_menus = re.findall(r'<nav\b[^>]*aria-label="EAM navigation"[^>]*>.*?</nav>', html, re.S)
        fsm_menus = re.findall(r'<nav\b[^>]*aria-label="FSM navigation"[^>]*>.*?</nav>', html, re.S)
        assert len(fsm_menus) == int(path in ("/apps/fsm/", FSM_PRICING)), (path, "Unexpected FSM menu count")
        if fsm_menus:
            menu = Page(fsm_menus[0])
            links = menu.values("a", "href")
            section_prefix = "#" if path == "/apps/fsm/" else "/apps/fsm/#"
            assert links[-2:] == [section_prefix + "faq", FSM_PRICING], (path, "Pricing must follow FAQ")
            assert all(href.startswith(section_prefix) for href in links[:-1]), (path, "Expected FSM overview section links")
            assert len(links) == len(set(links)), (path, "Duplicate FSM menu destination")
            current = ("location", "#overview") if path == "/apps/fsm/" else ("page", FSM_PRICING)
            assert menu.values("a", "href", **{"aria-current": current[0]}) == [current[1]], (path, "Incorrect initial FSM selection")
        assert len(eam_menus) == int(path in EAM_CONTENT_PATHS or path == EAM_PRICING), (path, "Unexpected EAM menu count")
        if eam_menus:
            menu = Page(eam_menus[0])
            links = menu.values("a", "href")
            assert [href for href in links if "#" not in href] == ["/apps/eam/", *EAM_TOPICS, EAM_PRICING], (path, "Incorrect EAM menu pages")
            assert menu.values("a", "href", **{"aria-current": "page"}) == [path], (path, "Incorrect current EAM page")
        if path in EAM_CONTENT_PATHS:
            pricing_link = r'<a\b[^>]*href="/apps/eam/pricing/"[^>]*>\s*EAM Pricing\s*</a>'
            assert re.search(pricing_link, eam_menus[0]), (path, "Missing EAM menu pricing link")
            editorial_html = html.replace(eam_menus[0], re.sub(pricing_link, "", eam_menus[0], count=1), 1)
            assert not re.search(r'pricing|₹|per asset per day|view prices', editorial_html, re.I), (path, "Pricing outside its EAM menu link")
            buttons = {attrs.get("href") for tag, attrs in page.tags
                       if tag == "a" and "ui-button" in attrs.get("class", "").split()}
            assert EAM_CONTENT_PATHS - {path} <= buttons, (path, "Missing EAM topic or overview CTA")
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
            if target.hostname != "procitec.in":
                continue
            dest = target.path or "/"
            if dest in pages:
                if target.fragment:
                    assert any(attrs.get("id") == target.fragment for _, attrs in pages[dest].tags), (path, ref)
            else:
                assert (DIST / unquote(dest.lstrip("/"))).is_file(), (path, ref)
    # Both retired website hosts use this catch-all. A path-specific location or a query
    # appended to the destination would change the redirect contract.
    snippet = (ROOT / "ops/nginx/legacy-locations.conf").read_text()
    directives = re.sub(r"#[^\n]*", "", snippet)
    catch_all = r"\s*location\s+/\s*\{\s*return\s+301\s+" + re.escape(SITE + BASE) + r"\s*;\s*\}\s*"
    assert re.fullmatch(catch_all, directives), (
        "The .io website hosts must redirect every public URL to the fixed Applications URL"
    )
    # Public application files must still ship at their current URLs.
    public = ROOT / "static/apps"
    for source in public.rglob("*"):
        if source.is_dir() or source.name.startswith("."):
            continue
        target = DIST / "apps" / source.relative_to(public)
        assert source.is_file() and target.is_file() and target.read_bytes() == source.read_bytes(), target
    check_error_documents(shared_layout)
    check_guide_categories(pages, article_paths, category_paths, original_paths)
    directory = pages["/enghub/guides/"]
    assert not directory.cards, "Guides home must contain only Tag and Category navigation"
    for target in set(former_topics.values()):
        destination = urlsplit(target)
        assert destination.path in pages, target
        if destination.fragment:
            assert destination.fragment in pages[destination.path].values("h2", "id"), target
    for path in article_paths | category_paths | original_paths | {"/enghub/guides/"}:
        assert not any("data-guide-topic" in attrs or "data-guide-filter" in attrs or attrs.get("aria-label") == "Topics"
                       for _, attrs in pages[path].tags), (path, "Retired Topics remain")
    parents = {path for path in category_paths if "/" not in path.removeprefix("/enghub/guides/categories/").strip("/")}
    home_categories = [attrs["href"] for tag, attrs in directory.tags if tag == "a" and "data-guide-category" in attrs]
    assert sorted(home_categories) == sorted(parents), "Guides home must link to every parent Category once"
    for path in parents:
        count = len(pages[path].values("a", "href", rel="bookmark"))
        section, = pages[path].values("section", "aria-label")
        expected_label = f"{section.removesuffix(' guides')}, {count} {'article' if count == 1 else 'articles'}"
        assert directory.values("a", "aria-label", href=path) == [expected_label], (path, "Incorrect home Category count")
    home_tags = json.loads((ROOT / "src/lib/content/guide-home-tags.json").read_text())
    selected = set(home_tags)
    assert len(home_tags) == len(selected) == 46, "Expected 46 distinct Tags in the home selection"
    labels = [attrs["data-original-tag"] for name, attrs in directory.tags if name == "a" and "data-original-tag" in attrs]
    assert labels == sorted(home_tags, key=str.casefold), "Guides home must show the approved Tags alphabetically"
    original_members = {}
    for path in article_paths:
        article = next(node for doc in pages[path].json_ld for node in doc["@graph"] if node["@type"] == "TechArticle")
        keywords = article.get("keywords", [])
        links = [(attrs["data-original-tag"], attrs["href"]) for name, attrs in pages[path].tags
                 if name == "a" and "data-original-tag" in attrs]
        assert [label for label, _ in links] == keywords, (path, "Original tags differ")
        for label, href in links:
            slug = re.sub(r"[^a-z0-9]+", "-", label.lower()).strip("-")
            assert href == f"/enghub/guides/tags/original/{slug}/", (label, "Incorrect original Tag link")
            original_members.setdefault((label, href), set()).add(path)
    assert {href for _, href in original_members} == original_paths, "Original Tag pages differ from sitemap"
    for (label, path), members in original_members.items():
        listed = pages[path].values("a", "href", rel="bookmark")
        assert listed and sorted(listed) == sorted(members), (path, "Incorrect original tag membership")
        if label in selected:
            count = len(listed)
            expected_label = f"{label}, {count} {'article' if count == 1 else 'articles'}"
            assert directory.values("a", "aria-label", href=path) == [expected_label], (path, "Incorrect home Tag link or count")
    assert TOOL_PATHS <= set(pages["/enghub/tools/"].values("a", "href")), "Tools must link to each calculator"
    assert SHIFT_ENERGY_TOOL_PATHS <= set(pages["/enghub/guides/shift-energy/"].values("a", "href")), "Shift energy guide must link to its calculators"
    assert "Sitemap: " + SITE + "/sitemap.xml" in (DIST / "robots.txt").read_text().splitlines()
    print(f"Verified {len(pages)} pages, shared headers and footers, application breadcrumbs, product and FAQ schema, "
          f"{len(moved_resources)} EngHub redirects, 404 recovery, social images, sitemaps, "
          "internal links, anchors, assets and the fixed .io website redirect.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--applications-only", action="store_true")
    mode.add_argument("--og-titles", metavar="OUTPUT_DIR", type=Path, help="check Open Graph title suffixes in a site build")
    args = parser.parse_args()
    if args.og_titles is not None:
        check_open_graph_titles(args.og_titles)
    elif args.applications_only:
        check_app_mount(ROOT / "build/apps-release/apps")
    else:
        check()
