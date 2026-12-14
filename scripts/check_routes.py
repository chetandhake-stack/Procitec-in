"""Check the published HTML, sitemap and website redirect configuration offline."""
import argparse
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
import json
import re
from urllib.parse import parse_qs, unquote, urljoin, urlsplit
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
CORPORATE_PATHS = {"/", "/about/", "/contact/", "/enghub/", "/enghub/editorial-policy/", *ENGHUB_DIRECTORIES} | TOOL_PATHS
APPLICATION_PATHS = {BASE, *(f"{BASE}{slug}/" for slug in PRODUCT_NAMES)}
AUTOPLAY_WORKFLOWS = {
    "/": ("connected-intelligence", None, 3, 15000),
    "/apps/eam/": ("switchboard-workflow", "breakdown", 5, 15200),
    "/apps/eam/asset-management/": ("transformer-installation", "install", 7, 19200),
    "/apps/ems/": ("ems-workflow", "preview", 6, 18200),
}
APPLICATION_REDIRECTS = json.loads((ROOT / "src/lib/content/legacy-app-paths.json").read_text())
CORPORATE_DESTINATIONS = {"/", "/about/", "/contact/"}
EAM_PRICING = "/apps/eam/pricing/"
EAM_QR_ACCESS = "/apps/eam/qr-access/"
EAM_EMAIL = "mailto:connect@procitec.in?subject=Procitec%20EAM%20demo%20or%20onboarding"
EAM_CAMPAIGNS = {
    EAM_QR_ACCESS: (
        "QR Access", "Scan the QR Code. Know Your Asset.", "Scan, Access, Act",
        ("Faster Access", "Improved Reliability", "Reduced Downtime", "Better Performance"),
    ),
    "/apps/eam/preventive-maintenance/": (
        "Preventive Maintenance", "What’s Due This Week?", "Plan, Schedule, Maintain",
        ("Scheduled Service", "Due Visibility", "Better Planning", "Fewer Surprises"),
    ),
    "/apps/eam/breakdown-management/": (
        "Breakdown Management", "Machine Down. What Next?", "Report, Assign, Resolve",
        ("Faster Reporting", "Clear Ownership", "Status Tracking", "Repair History"),
    ),
    "/apps/eam/digital-inspections/": (
        "Digital Inspections", "What Did the Last Shift Find?", "Inspect, Record, Review",
        ("Consistent Checks", "Photo Evidence", "Recorded Findings", "Better Follow-up"),
    ),
    "/apps/eam/condition-monitoring/": (
        "Condition Monitoring", "Is Your Equipment Running Hotter?", "Record, Compare, Investigate",
        ("Reading History", "Warning Limits", "Trend Visibility", "Early Investigation"),
    ),
    "/apps/eam/spare-parts-management/": (
        "Spare Parts Management", "Is the Right Spare Available?", "Identify, Check, Prepare",
        ("Linked Spares", "Stock Visibility", "Reorder Levels", "Job Readiness"),
    ),
    "/apps/eam/asset-history/": (
        "Asset History", "What Happened to This Machine?", "Find, Review, Compare",
        ("Service Dates", "Repair Notes", "Past Checks", "Downtime Log"),
    ),
    "/apps/eam/digital-sops/": (
        "Digital SOPs", "The Right Procedure. At the Machine.", "Draft, Approve, Use",
        ("SOP Library", "Revision History", "Machine Links", "Consistent Checks"),
    ),
    "/apps/eam/work-orders/": (
        "Work Orders", "Who Is Doing What?", "Assign, Track, Close",
        ("Clear Priorities", "Assigned Technician", "Task Results", "Optional Sign-off"),
    ),
    "/apps/eam/asset-relationships/": (
        "Asset Relationships", "What Else Depends on This Machine?", "Link, Trace, Plan",
        ("Power Feeds", "Air Supply", "Control Links", "Shutdown Planning"),
    ),
    "/apps/eam/downtime-analysis/": (
        "Downtime Analysis", "Why Does This Machine Keep Stopping?", "Log, Compare, Act",
        ("Stop Times", "Time Lost", "Repeat Faults", "Repair History"),
    ),
    "/apps/eam/maintenance-reports/": (
        "Maintenance Reports", "See Your Plant’s Maintenance Status.", "Review, Compare, Decide",
        ("Open Jobs", "Service Dates", "Inspection Status", "Completion Trends"),
    ),
}
EAM_USE_CASES = "/apps/eam/applications/"
EAM_LANDING_PAGES = EAM_USE_CASES + "landing-pages/"
FSM_PRICING = "/apps/fsm/pricing/"
FSM_OVERVIEW = "/apps/fsm/"
FSM_TOPICS = {
    "/apps/fsm/installed-base/": "Installed base management",
    "/apps/fsm/service-operations/": "Field service operations",
    "/apps/fsm/warranty-amc/": "Warranty & AMC management",
    "/apps/fsm/applications/": "Field service use cases",
}
APP_DETAIL_PATHS = {EAM_PRICING, *EAM_CAMPAIGNS, EAM_LANDING_PAGES, FSM_PRICING, *FSM_TOPICS}
EAM_TOPICS = {
    "/apps/eam/asset-management/": "Asset records & relationships",
    "/apps/eam/maintenance-inspections/": "Maintenance & inspections",
    "/apps/eam/readings-reporting/": "Equipment readings & reporting",
    EAM_USE_CASES: "Applications, industries & teams",
}
EAM_CONTENT_PATHS = {"/apps/eam/", *EAM_TOPICS}
PAGE_COLOR_THEMES = {
    **dict.fromkeys(EAM_TOPICS, "eam"),
    **dict.fromkeys(FSM_TOPICS, "fsm"),
    "/": "corporate",
    "/about/": "corporate",
    "/contact/": "corporate",
    "/apps/eam/": "eam",
    EAM_PRICING: "eam",
    **dict.fromkeys(EAM_CAMPAIGNS, "eam"),
    EAM_LANDING_PAGES: "eam",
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
        self.html = html
        self.anchor = None
        self.anchor_text = []
        self.link_labels = []
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        href = attrs.get("href")
        if href:
            host = urlsplit(href).hostname or ""
            assert unquote(host).lower().rstrip(".") != "ems.procitec.io", (
                f"Public link to the EMS application host: {href}. Use /apps/ems/ for product discovery."
            )
        self.tags.append((tag, attrs))
        if tag == "main":
            self.in_main = True
        elif tag == "a" and self.in_main:
            self.main_links.append(attrs.get("href"))
        if tag == "a":
            self.anchor = attrs
            self.anchor_text = []
        if tag == "article":
            self.card_links = []
            self.cards.append(self.card_links)
        elif tag == "a" and self.card_links is not None:
            self.card_links.append(attrs)
        if tag == "script":
            self.in_json_ld = attrs.get("type") == "application/ld+json"

    def handle_endtag(self, tag):
        if tag == "a" and self.anchor is not None:
            visible = " ".join("".join(self.anchor_text).split())
            self.link_labels.append((self.anchor.get("href"), visible, self.anchor.get("aria-label", visible)))
            self.anchor = None
        if tag == "main":
            self.in_main = False
        if tag == "article":
            self.card_links = None
        if tag == "script":
            self.in_json_ld = False

    def handle_data(self, data):
        if self.anchor is not None:
            self.anchor_text.append(data)
        if self.in_json_ld:
            self.json_ld.append(json.loads(data))

    def values(self, tag, attr, **match):
        return [attrs.get(attr) for name, attrs in self.tags
                if name == tag and all(attrs.get(k) == v for k, v in match.items())]

    def color_scopes(self):
        return [(name, attrs["data-color-theme"]) for name, attrs in self.tags if "data-color-theme" in attrs]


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
        assert not {"creativeWorkStatus", "offers", "downloadUrl"}.intersection(app), url
        assert app["featureList"] == ["Energy consumption", "Electrical demand", "Equipment-level energy performance"], url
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
    pages = {}
    for path in ("404.html", "apps/404.html"):
        html = (DIST / path).read_text()
        assert shared_header_and_footer(html, path) == shared_layout, f"{path}: header or footer differs from the homepage"
        page = Page(html)
        pages["/" + path] = page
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
    return pages


def check_social_images(page, url, output=DIST):
    image_urls = page.values("meta", "content", property="og:image")
    path = urlsplit(url).path
    uses_fallback = path in ("/about/", "/contact/") or path.startswith("/enghub/")
    if path == "/" or path.startswith(BASE) or uses_fallback:
        assert len(image_urls) == 1 and image_urls[0].startswith(SITE + BASE), f"{url}: expected one share image"
        assert page.values("meta", "content", name="twitter:image") == image_urls, f"{url}: X and Open Graph images differ"
        assert page.values("meta", "content", name="twitter:card") == ["summary_large_image"], f"{url}: expected a large X card"
        width, height = ("1080", "1080") if path in EAM_CAMPAIGNS else ("1200", "630")
        for tag, expected in (("og:image:type", "image/jpeg"), ("og:image:width", width), ("og:image:height", height)):
            assert page.values("meta", "content", property=tag) == [expected], f"{url}: expected {tag} to be {expected}"
        alts = page.values("meta", "content", property="og:image:alt")
        assert len(alts) == 1 and alts[0].strip(), f"{url}: missing or duplicate share image alt text"
        assert page.values("meta", "content", name="twitter:image:alt") == alts, f"{url}: X and Open Graph image alt text differ"
        if path == BASE:
            assert alts[0].startswith("Procitec. Make the Right Way to Work Second Nature."), (
                f"{url}: expected the Procitec name and directory headline"
            )
        image_file = output / unquote(urlsplit(image_urls[0]).path.lstrip("/"))
        if path in EAM_CAMPAIGNS:
            assert image_file.stat().st_size < 600_000, f"{url}: WhatsApp preview must be under 600 KB"
        with image_file.open("rb") as image:
            assert image.read(3) == b"\xff\xd8\xff", f"{url}: expected a JPEG at {image_file}"
        card_name = "share-home" if uses_fallback or path == "/" else "share-" + path.strip("/").replace("/", "-")
        assert image_file.name.startswith(card_name + ".") and image_file.suffix == ".jpg", (
            f"{url}: expected the {card_name} share card"
        )
    for tag, images in [
        ("og:image", image_urls),
        ("twitter:image", page.values("meta", "content", name="twitter:image")),
    ]:
        for image in images:
            target = urlsplit(image)
            assert target.scheme == "https" and target.hostname, f"{url}: invalid {tag}: {image}"
            if target.hostname == "procitec.in":
                file = output / unquote(target.path.lstrip("/"))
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
        if path in EAM_TOPICS or path in FSM_TOPICS:
            document_titles = re.findall(r"<title>(.*?)</title>", head.html, re.S)
            assert [unescape(title) for title in document_titles] == titles, (path, "Topic document title differs")
            assert head.values("meta", "content", name="twitter:title") == titles, (path, "Topic X title differs")
        checked += 1
    assert checked, f"{output}: no pages with Open Graph titles to check"
    print(f"Verified Open Graph title suffixes on {checked} pages in {output}.")


def sitemap_urls(file):
    sitemap = ElementTree.parse(file)
    urls = [entry.text for entry in sitemap.findall("{*}url/{*}loc")]
    assert len(urls) == len(set(urls)), f"Duplicate sitemap entry in {file}"
    return set(urls)


EMS_CONTACT = "/contact/#ems-enquiry"
EMS_EMAIL = "mailto:connect@procitec.in?subject=Procitec%20EMS%20enquiry"


def check_contact_us(page, target, count):
    labels = [(visible, accessible) for href, visible, accessible in page.link_labels if href == target]
    assert labels == [("Contact us", "Contact us")] * count, (target, labels)


def check_ems_positioning(page, path):
    if path in {"/", "/about/", "/contact/", BASE, BASE + "ems/", BASE + "dashflow/"}:
        obsolete = r"coming soon|pre[- ]launch|(?:preview|planned|upcoming) (?:procitec )?ems|ems preview"
        assert not re.search(obsolete, page.html, re.I), (path, "Obsolete EMS positioning")
    if path == "/":
        card, = [card for card in re.findall(r"<article\b.*?</article>", page.html, re.S)
                 if 'href="/apps/ems/"' in card]
        assert re.search(r">\s*Live\s*<", card), "Missing Live label on the homepage EMS card"
        card = re.sub(r'<span\b[^>]*aria-hidden="true"[^>]*>\s*→\s*</span>', "", card)
        labels = Page(card).link_labels
        assert labels == [(BASE + "ems/", label, label) for label in ("Energy Management System", "Explore EMS")], labels
    elif path == BASE:
        directory = page.html.partition('id="applications"')[2].partition("</section>")[0]
        block = re.search(r'data-color-theme="ems"(.*?)(?=data-color-theme=|$)', directory, re.S)
        assert block, (path, "Missing EMS directory card")
        card = block[1]
        assert not re.search(r">\s*Live\s*<", card, re.I), (path, "Unexpected EMS directory status badge")


def check_ems_overview(page, contact):
    """Verify the sold product, its enquiry actions and the earlier public section destinations."""
    nav, = re.findall(r'<nav\b[^>]*aria-label="EMS navigation"[^>]*>.*?</nav>', page.html, re.S)
    menu = Page(nav)
    check_contact_us(menu, contact, 1)
    assert menu.values("a", "href", **{"data-section-id": "enquiry"}) == [contact], "EMS menu must identify the closing enquiry section"
    for section, label in (("overview", "Request a Demo"), ("enquiry", "Contact us")):
        block = re.search(fr'<section id="{section}"[^>]*>(.*?)</section>', page.html, re.S)
        assert block, section
        actions = Page(block[1]).link_labels
        assert actions == [(contact, label, label)], (section, actions)
    main, = re.findall(r"<main\b[^>]*>.*?</main>", page.html, re.S)
    actions = [(href, visible, name) for href, visible, name in Page(nav + main).link_labels
               if href.startswith(("/contact/", "mailto:")) or re.search(r"\bdemo\b|contact us|enquir", " ".join((href, visible, name)), re.I)]
    assert actions == [(contact, label, label) for label in ("Contact us", "Request a Demo", "Contact us")], actions
    sections = page.values("section", "id")
    features = [value for value in sections if value and value.startswith("feature-")]
    assert features == ["feature-consumption", "feature-demand", "feature-performance"]
    legacy = ("monitoring", "quality", "reactive", "cost", "equipment", "distribution", "renewable",
              "alerts", "intelligence", "carbon", "multisite", "reporting", "mobile")
    ids = [attrs.get("id") for _, attrs in page.tags]
    assert all(ids.count("feature-" + key) == 1 for key in legacy)
    assert all("#" + value in page.main_links for value in features), "Missing EMS feature index destination"
    assert page.values("nav", "id", **{"aria-label": "EMS navigation"}) == ["ems-navigation"]
    assert len(page.values("button", "aria-label", **{"aria-haspopup": "dialog"})) == 3, "Missing EMS chart detail"
    hero_srcsets = page.values("img", "srcset", fetchpriority="high")
    assert len(hero_srcsets) == 1 and hero_srcsets[0], "Expected one responsive EMS hero"
    assert all("hero-desktop." in candidate for candidate in hero_srcsets[0].split(",")), "Expected the same EMS artwork at every size"
    assert not any("hero-mobile" in (srcset or "") for srcset in page.values("source", "srcset")), "Unexpected mobile hero override"
    card_alt, = page.values("meta", "content", property="og:image:alt")
    assert card_alt.startswith("Procitec. "), "Expected the Procitec name alone on the EMS share card"
    description, = page.values("meta", "content", property="og:description")
    assert "Industrial Energy Management System" in card_alt
    assert "Industrial Energy Management System" in page.html.split("<h1", 1)[1].split("</h1>", 1)[0]
    assert not re.search(r"coming soon|pre[- ]launch|preview EMS|planned feature|product facts · live", page.html, re.I)
    assert "industrial energy consumption" in description.lower()


def check_pricing_enquiry(page, product):
    buttons = [link for link in page.link_labels if link[1] == "Email us" or link[2] == "Email us"]
    assert buttons == [(f"mailto:sales@procitec.in?subject=Procitec%20{product}%20Pricing%20Enquiry", "Email us", "Email us")], buttons


def check_workflow_autoplay(page, path):
    enabled = [attrs for _, attrs in page.tags if "data-autoplay-on-view" in attrs]
    if path not in AUTOPLAY_WORKFLOWS:
        assert not enabled, (path, "Unexpected autoplay")
        return
    workflow_id, initial_scene, count, total_ms = AUTOPLAY_WORKFLOWS[path]
    assert [attrs.get("id") for attrs in enabled] == [workflow_id], (path, "Autoplay workflow")
    assert "data-playing" not in enabled[0], (path, "Playback must wait for visibility")
    assert sum("data-animation-card" in attrs for _, attrs in page.tags) == 1, path
    controls = [attrs for tag, attrs in page.tags if tag == "button" and "data-play" in attrs]
    assert len(controls) == 1 and controls[0]["data-play"] == "pause", (path, "Shared Play/Pause control")
    assert controls[0].get("aria-label") == "Play animation", (path, "Playback label")
    assert controls[0]["aria-controls"] in page.values("div", "id", role="group"), (path, "Playback target")
    assert not any("data-play-label" in attrs for _, attrs in page.tags), (path, "Icon-only playback")
    durations = [int(attrs["data-duration"]) for _, attrs in page.tags if "data-scene" in attrs]
    assert len(durations) == count, (path, "Workflow steps")
    assert enabled[0].get("data-step") == initial_scene, (path, "Opening scene")
    assert enabled[0].get("data-brand") == ("idle" if path == "/" else None), (path, "Opening brand")
    assert enabled[0].get("data-brand-duration") == "1200", (path, "Brand transition")
    assert sum(durations) + (2 if path == "/" else 1) * 1200 == total_ms <= 20000, (path, "Workflow duration")
    brand = re.search(r'<div\b[^>]*\bclass="brand-frame\b[^"]*"[^>]*>(.*?)</p>', page.html, re.S)
    assert brand, (path, "Missing workflow brand")
    brand_text = " ".join(re.sub(r"<[^>]*>", " ", brand[1]).split())
    expected = {
        "corporate": "Procitec Engineering Connected Intelligence",
        "eam": "Procitec EAM Enterprise Asset Manager",
        "ems": "Procitec EMS Energy Management System",
    }
    assert brand_text == expected[PAGE_COLOR_THEMES[path]], (path, "Closing brand", brand_text)


def check_homepage_workflow(page):
    assert page.values("section", "aria-labelledby")[:3] == [
        "home-title", "connected-intelligence-title", "priorities",
    ], "The workflow must sit between the hero and the application cards"
    section = re.search(r'<section\b[^>]*\bid="connected-intelligence"[^>]*>.*?</section>', page.html, re.S)
    assert section, "Missing Engineering Connected Intelligence workflow"
    workflow = Page(section[0])
    assert workflow.values("h2", "id") == ["connected-intelligence-title"]
    assert workflow.values("section", "data-brand") == ["idle"]
    assert workflow.values("button", "aria-controls", **{"data-play": "pause"}) == ["connected-intelligence-stage"]
    steps = workflow.values("button", "data-scene", **{"aria-controls": "connected-intelligence-stage"})
    assert [step for step in steps if step] == ["connect", "monitor", "manage"]
    scopes = workflow.color_scopes()
    assert scopes[:2] == [("div", "eam"), ("div", "ems")]
    assert set(scopes[2:]) == {("g", "eam"), ("g", "ems")}
    assert page.color_scopes() == [("main", PAGE_COLOR_THEMES["/"]), *scopes], "Product colors outside the workflow"


def check_text_rotation(page, message_id, interval):
    assert page.values("p", "data-message-rotation", id=message_id) == [str(interval)], (
        f"Incorrect text rotation interval for {message_id}"
    )
    assert not any(message_id in (attrs.get("aria-controls") or "").split() for _, attrs in page.tags), (
        f"Text rotation must not have a control for {message_id}"
    )


def application_section_title(page, section_id, context):
    heading_id, = page.values("section", "aria-labelledby", id=section_id)
    assert heading_id, f"Missing accessible heading for {context} section {section_id}"
    header = re.search(
        rf'<p\b[^>]*\bclass="([^"]*)"[^>]*>([^<]*)</p>\s*<h2\b[^>]*\bid="{re.escape(heading_id)}"',
        page.html,
    )
    assert header and "text-primary" in header[1].split(), f"Missing app-colored title for {context} section {section_id}"
    title = unescape(header[2]).strip()
    assert title, f"Empty section title for {context} section {section_id}"
    return title


def check_application_sections(page, slug):
    main_match = re.search(r'<main\b[^>]*>.*?</main>', page.html, re.S)
    nav_match = re.search(rf'<nav\b[^>]*id="{slug}-navigation"[^>]*>.*?</nav>', page.html, re.S)
    assert main_match and nav_match, f"Missing {slug} page content or navigation"
    main = Page(main_match[0])
    menu = Page(nav_match[0])
    overview_link = f"{BASE}{slug}/" if slug in ("eam", "fsm") else "#overview"
    assert menu.values("a", "data-mobile-label", href=overview_link) == ["Overview"], f"Incorrect mobile overview label for {slug}"
    assert re.search(r'<span\b[^>]*\bdata-current-label\b[^>]*>Overview</span>', nav_match[0]), f"Missing initial mobile overview label for {slug}"
    hero_classes, = main.values("section", "class", id="overview")
    assert "bg-surface" in hero_classes.split(), f"The {slug} hero must use the shared overview surface"
    section_labels = {href[1:]: label for href, label, _ in menu.link_labels if href.startswith("#")}
    for submenu in re.findall(r'<details\b[^>]*>.*?</details>', nav_match[0], re.S):
        panel = Page(submenu)
        assert any(tag == "ul" and "data-submenu-panel" in attrs for tag, attrs in panel.tags), (
            f"{slug} submenu is missing the shared focus boundary"
        )
        assert len(panel.link_labels) <= 5, f"Too many links in a {slug} submenu"
    for section_id in main.values("section", "id"):
        if section_id in {"overview", "enquiry", "qr-asset-management"}:
            continue
        assert section_id, f"Missing section anchor on {slug} overview"
        title = application_section_title(main, section_id, slug)
        if section_id in section_labels:
            assert title == section_labels[section_id], f"Page title and menu label differ for {slug} section {section_id}"
    enquiry_classes, = main.values("section", "class", id="enquiry")
    assert "bg-text-primary" in enquiry_classes.split(), f"The {slug} closing section must start with the shared enquiry panel"


def check_topic_sections(page, path, slug):
    index = re.search(r'<nav\b[^>]*aria-label="On this page"[^>]*>.*?</nav>', page.html, re.S)
    menu = re.search(rf'<nav\b[^>]*id="{slug}-navigation"[^>]*>.*?</nav>', page.html, re.S)
    assert index and menu, f"Missing navigation for topic {path}"
    links = [(href, label) for href, label, _ in Page(index[0]).link_labels]
    submenu = [(href.removeprefix(path), label) for href, label, _ in Page(menu[0]).link_labels if href.startswith(path + "#")]
    assert links and links == submenu, f"Topic index and app submenu differ for {path}"
    section_ids = [href[1:] for href, _ in links]
    assert [id for id in page.values("section", "id") if id in section_ids] == section_ids, f"Incorrect section order for {path}"
    for section_id, (_, label) in zip(section_ids, links):
        assert application_section_title(page, section_id, path) == label, f"Topic section title and menu label differ for {path}#{section_id}"
    assert application_section_title(page, "faq", path) == "FAQs", f"Missing topic FAQ title for {path}"


def check_fsm_pages(pages, demo_href):
    overview = pages[FSM_OVERVIEW]
    expected_order = ["overview", "lifecycle", "features", "installed-base", "benefits", "applications",
                      "fsm-vs-eam", "faq", "enquiry"]
    assert overview.values("section", "id") == expected_order, "Incorrect FSM overview section order"
    bookmarks = set(expected_order) | {"introduction", "customers", "roles", "mobile-service",
                                       "service-comparison", "platform-highlights", "platform-diagram", "fsm-platform-title"}
    for target in bookmarks:
        assert sum(attrs.get("id") == target for _, attrs in overview.tags) == 1, ("Missing or repeated FSM bookmark", target)
    cards = re.search(r'<section\b[^>]*id="features"[^>]*>.*?</section>', overview.html, re.S)
    assert cards and Page(cards[0]).values("a", "href") == list(FSM_TOPICS), "Incorrect FSM overview topic cards"
    assert "https://eam.procitec.io/login" in overview.main_links, "Missing Open FSM link"

    menu_paths = [FSM_OVERVIEW, *FSM_TOPICS, FSM_PRICING]
    overview_submenu = [
        ("lifecycle", "Service lifecycle"), ("features", "Explore FSM"), ("installed-base", "Installed base"),
        ("benefits", "Benefits & fit"), ("faq", "FAQs"),
    ]
    for path in menu_paths:
        page = pages[path]
        menus = re.findall(r'<nav\b[^>]*aria-label="FSM navigation"[^>]*>.*?</nav>', page.html, re.S)
        assert len(menus) == 1, (path, "Expected one FSM navigation")
        menu = Page(menus[0])
        links = menu.values("a", "href")
        assert [href for href in links if "#" not in href] == menu_paths, (path, "Incorrect FSM page links")
        assert len(links) == len(set(links)), (path, "Duplicate FSM menu destination")
        assert menu.values("a", "href", **{"aria-current": "page"}) == [path], (path, "Incorrect current FSM page")
        assert [(href.removeprefix(FSM_OVERVIEW + "#"), label) for href, label, _ in menu.link_labels
                if href.startswith(FSM_OVERVIEW + "#")] == overview_submenu, (path, "Incorrect FSM overview submenu")
        for submenu in re.findall(r'<details\b[^>]*>.*?</details>', menus[0], re.S):
            assert len(Page(submenu).link_labels) <= 5, (path, "Too many links in an FSM submenu")
        if path != FSM_PRICING:
            assert page.main_links.count(demo_href) == 2, (path, "Missing FSM hero or closing demo link")
        if path in FSM_TOPICS:
            check_topic_sections(page, path, "fsm")
            check_app_breadcrumbs(page, SITE + path, ("FSM", SITE + FSM_OVERVIEW), (FSM_TOPICS[path], SITE + path))
            assert {FSM_OVERVIEW, *FSM_TOPICS} - {path} <= set(page.main_links), (path, "Missing related FSM page links")
            questions = [node for doc in page.json_ld for node in doc["@graph"] if node.get("@type") == "FAQPage"]
            assert len(questions) == 1 and questions[0]["mainEntity"], (path, "Missing topic FAQs")


def check_eam_overview(page):
    check_text_rotation(page, "eam-overview-messages", 5000)
    sections = page.values("section", "id")
    overview = sections.index("overview")
    assert sections[overview:overview + 5] == [
        "overview", "switchboard-workflow", "at-a-glance", "why-procitec-eam", "field-workflow",
    ], (
        "The EAM hero must lead into the switchboard workflow, feature cards, philosophy and CNC-01 walkthrough"
    )
    assert application_section_title(page, "switchboard-workflow", "eam") == "Illustrative EAM workflow"
    durations = page.values("button", "data-duration", **{"aria-controls": "workflow-stage"})
    assert [duration for duration in durations if duration is not None] == [
        "2000", "3000", "3000", "3000", "3000",
    ], "The five switchboard steps must take 14 seconds before the closing brand"
    assert application_section_title(page, "why-procitec-eam", "eam") == "Why Procitec EAM?"
    menu = re.search(r'<nav\b[^>]*id="eam-navigation"[^>]*>.*?</nav>', page.html, re.S)
    assert menu, "Missing EAM navigation"
    prefix = BASE + "eam/#"
    navigation = Page(menu[0])
    overview_links = [(href.removeprefix(prefix), label) for href, label, _ in navigation.link_labels if href.startswith(prefix)]
    assert overview_links == [
        ("at-a-glance", "EAM at a glance"),
        ("field-workflow", "Features & workflow"),
        ("asset-record", "Asset records & lifecycle"),
        ("business-benefits", "Benefits & fit"),
    ], "Incorrect EAM overview submenu"
    assert "data-section-menu" in navigation.tags[0][1], "EAM overview must track the active submenu group"
    assert navigation.values("a", "data-section-id", href=BASE + "eam/") == ["overview"]
    for section_id, _ in overview_links:
        assert navigation.values("a", "data-section-id", href=prefix + section_id) == [section_id]
    expected_ids = [
        "switchboard-workflow", "at-a-glance", "why-procitec-eam", "field-workflow", "core-modules", "asset-record", "asset-lifecycle",
        "business-benefits", "equipment-relationships", "eam-teams", "faq", "enquiry",
    ]
    assert [section_id for section_id in sections if section_id in expected_ids] == expected_ids, "Incorrect EAM overview section order"
    glance = re.search(r'<section\b[^>]*id="at-a-glance"[^>]*>.*?</section>', page.html, re.S)
    assert glance, "Missing EAM at a glance"
    expected_cards = [
        ("Digital Asset Passport", "One digital identity for every physical asset.",
         "/apps/eam/asset-management/#identity"),
        ("Connected Equipment", "Power, utility, control and equipment dependencies.",
         "/apps/eam/asset-management/#relationships"),
        ("Digital Maintenance", "Structured requests, work orders and task execution.",
         "/apps/eam/maintenance-inspections/#work"),
        ("Preventive Maintenance", "Recurring maintenance plans and due-date visibility.",
         "/apps/eam/maintenance-inspections/#planning"),
        ("Digital Inspections", "Standardised checks, observations and evidence.",
         "/apps/eam/maintenance-inspections/#inspections"),
        ("Digital SOP Library", "Reusable, approved equipment procedures.",
         "/apps/eam/maintenance-inspections/#sop-management"),
        ("Manual Meter Readings", "Operating parameters, consumption and condition trends.",
         "/apps/eam/readings-reporting/#parameters"),
        ("BOM & Spares", "Equipment-linked components and spare parts.",
         "/apps/eam/maintenance-inspections/#spares-preparation"),
        ("Digital Signatures", "Completion acknowledgement with recorded sign-off time.",
         "/apps/eam/maintenance-inspections/#work-order-sign-off"),
        ("Analytics & Reports", "Turn recorded activities into management insights.",
         "/apps/eam/readings-reporting/#reports"),
        ("Mobile-First Access", "Access equipment information at the point of work.",
         "/apps/eam/asset-management/#qr"),
        ("Role-Based Access", "Controlled access across sites and responsibilities.",
         "/apps/eam/applications/#teams"),
    ]
    titles = [title for title, _, _ in expected_cards]
    assert [unescape(text).strip() for text in re.findall(r'<h3\b[^>]*>([^<]+)</h3>', glance[0])] == titles, (
        "Incorrect EAM at a glance titles or order"
    )
    descriptions = re.findall(r'<p\b[^>]*\bid="glance-[^"]+-description"[^>]*>([^<]+)</p>', glance[0])
    assert [unescape(text).strip() for text in descriptions] == [
        description for _, description, _ in expected_cards
    ], "Incorrect EAM at a glance descriptions or order"
    assert Page(glance[0]).values("a", "href") == [href for _, _, href in expected_cards], (
        "Incorrect EAM at a glance destinations or order"
    )
    app, = [node for document in page.json_ld for node in document["@graph"] if node.get("@type") == "WebApplication"]
    assert app["featureList"] == titles, "EAM software features must match the visible cards in order"
    topic_links = [href for href in page.main_links if href in EAM_TOPICS]
    assert sorted(topic_links) == sorted(EAM_TOPICS), "Expected exactly one direct overview link per EAM topic page"


def check_eam_landing_pages(pages):
    for path in EAM_CONTENT_PATHS | {EAM_PRICING}:
        assert pages[path].values("a", "href").count(EAM_LANDING_PAGES) == int(path == EAM_USE_CASES), path
    related, = re.findall(r'<nav\b[^>]*aria-label="Explore related EAM pages"[^>]*>.*?</nav>',
                          pages[EAM_USE_CASES].html, re.S)
    row = Page(related)
    assert row.values("a", "href") == ["/apps/eam/", *[p for p in EAM_TOPICS if p != EAM_USE_CASES], EAM_LANDING_PAGES]
    assert row.link_labels[-1] == (EAM_LANDING_PAGES, "Landing Pages", "Landing Pages")
    assert "ui-button" in row.values("a", "class", href=EAM_LANDING_PAGES)[0].split()

    directory = pages[EAM_LANDING_PAGES]
    shared_header_and_footer(directory.html, EAM_LANDING_PAGES)
    check_app_breadcrumbs(directory, SITE + EAM_LANDING_PAGES, ("EAM", SITE + "/apps/eam/"),
                          (EAM_TOPICS[EAM_USE_CASES], SITE + EAM_USE_CASES), ("Landing Pages", SITE + EAM_LANDING_PAGES))
    assert "<title>Procitec EAM — Landing Pages</title>" in directory.html
    assert directory.main_links[0] == EAM_USE_CASES
    listing, = [node for doc in directory.json_ld for node in doc["@graph"] if node["@type"] == "ItemList"]
    items = listing["itemListElement"]
    assert [item["url"] for item in items] == [SITE + path for path in EAM_CAMPAIGNS]
    assert [item["position"] for item in items] == list(range(1, len(items) + 1))
    main = directory.html.partition("<main")[2].partition("</main>")[0]
    cards = re.split(r'<div\b[^>]*\bdata-card\b[^>]*>', main)[1:]
    assert len(cards) == len(items)
    for index, (markup, item) in enumerate(zip(cards, items)):
        card = Page(markup)
        path = urlsplit(item["url"]).path
        campaign = pages[path]
        title, = campaign.values("meta", "content", property="og:title")
        summary, = campaign.values("meta", "content", property="og:description")
        image, = campaign.values("meta", "content", property="og:image")
        image_alt, = campaign.values("meta", "content", property="og:image:alt")
        thumbnail, = [attrs for tag, attrs in card.tags if tag == "img"]
        variants = [entry.split() for entry in thumbnail["srcset"].split(",")]
        prefix = urlsplit(image).path.removesuffix(".jpg") + "_"
        assert all(src.startswith(prefix) and src.endswith(".webp") for src, _ in variants), path
        assert {width for _, width in variants} == {"320w", "480w", "640w", "800w", "960w"}, path
        assert [thumbnail["src"], "640w"] in variants and thumbnail["sizes"], path
        assert thumbnail["alt"] == image_alt, path
        assert (thumbnail["width"], thumbnail["height"]) == ("640", "640"), path
        assert thumbnail["loading"] == ("eager" if index == 0 else "lazy"), path
        assert item["name"] == title.removesuffix(" | Procitec EAM")
        assert item["name"] + "</h2>" in unescape(markup) and summary.splitlines()[0] + "</p>" in unescape(markup)
        assert card.link_labels[0] == (path, "Open Landing Page", "Open Landing Page")
        assert card.values("input", "value", type="url") == [SITE + path]
        assert card.values("button", "type") == ["button"] and "Copy Link</button>" in markup
        share, label, _ = card.link_labels[1]
        target = urlsplit(share)
        assert label == "Share on WhatsApp" and (target.scheme, target.netloc, target.path) == ("https", "wa.me", "/")
        assert parse_qs(target.query) == {"text": [SITE + path]}, share


def check_eam_campaign(page, path, demo):
    url = SITE + path
    name, headline, steps, benefits = EAM_CAMPAIGNS[path]
    slug = path.rstrip("/").split("/")[-1]
    details_id = "qr-details" if path == EAM_QR_ACCESS else f"{slug}-details"
    assert not any(tag in {"header", "footer", "nav"} for tag, _ in page.tags), "Unexpected campaign navigation"
    assert "All rights reserved" not in page.html, "Unexpected campaign copyright strip"
    assert page.values("a", "href") == page.main_links, "Unexpected links outside the campaign"
    check_app_breadcrumbs(page, url, ("EAM", SITE + "/apps/eam/"), (name, url))
    assert page.values("meta", "content", property="og:url") == [url]
    title, = page.values("meta", "content", property="og:title")
    assert title == f"{headline} | Procitec EAM", path
    description, = page.values("meta", "content", name="description")
    share, = page.values("meta", "content", property="og:description")
    intro, contact = share.splitlines()
    assert intro.strip() and description.strip() and intro != description, path
    assert contact == "connect@procitec.in · 9822117755", path
    if path == EAM_QR_ACCESS:
        assert description == "Access asset details, maintenance history and work orders at the machine."
        assert share == "View asset history and work orders.\nconnect@procitec.in · 9822117755"
    assert page.values("meta", "content", name="twitter:description") == [share]
    details, = re.findall(rf'<div\b[^>]*\bid="{details_id}"[^>]*>(.*?)</div>', page.html, re.S)
    label, summary = re.findall(r"<p\b[^>]*>([^<]+)</p>", details)
    heading, = re.findall(r"<h1\b[^>]*>([^<]+)</h1>", details)
    assert unescape(f"{heading} | {label}") == title, "Campaign headline and product must match the share title"
    assert unescape(summary) == intro, "Campaign copy must match the share summary"
    contacts = [
        (EAM_EMAIL, "connect@procitec.in", "Email connect@procitec.in"),
        ("tel:+919822117755", "9822117755", "Call 9822117755"),
    ]
    assert page.main_links == ["#" + details_id, demo, "/apps/eam/", *[c[0] for c in contacts]], page.main_links
    assert page.link_labels[-2:] == contacts, page.link_labels
    assert page.values("a", "aria-label", href="#" + details_id) == ["View EAM details and demo options"]
    for href, label in ((demo, "Request a Demo"), ("/apps/eam/", "Explore Procitec EAM")):
        assert (href, label, label) in page.link_labels, (url, href, label)
    assert not set(EAM_CAMPAIGNS).intersection(page.values("a", "href")), "Campaign must stay out of navigation"
    social_alt, = page.values("meta", "content", property="og:image:alt")
    assert social_alt.startswith(f"Procitec EAM. {headline} "), social_alt
    poster_heading = "QR Code in Action" if path == EAM_QR_ACCESS else name
    messages = (poster_heading, steps, *benefits)
    assert f'<p class="sr-only">{". ".join(messages)}.</p>' in page.html, path
    assert all(message not in social_alt for message in messages), social_alt
    poster, = [attrs for tag, attrs in page.tags if tag == "img"]
    assert poster["alt"].strip(), path
    assert not page.values("source", "srcset"), "Use the full portrait on every screen"
    assert (poster["width"], poster["height"]) == ("1080", "2160")
    assert poster["fetchpriority"] == "high" and poster["loading"] == "eager"
    assert "object-contain" in poster["class"] and "object-cover" not in poster["class"]
    variants = [entry.split() for entry in poster["srcset"].split(",")]
    assert [poster["src"], "1080w"] in variants, poster["src"]
    assert all(f"/share-apps-eam-{slug}." in src and src.endswith(".webp") for src, _ in variants), variants
    assert {size for _, size in variants} >= {"360w", "1080w"}, variants


def check_app_mount(mount):
    paths = APPLICATION_PATHS | APP_DETAIL_PATHS | EAM_TOPICS.keys()
    assert sitemap_urls(mount / "sitemap.xml") == {SITE + path for path in paths}
    pages = {path: Page((mount / path.removeprefix(BASE) / "index.html").read_text()) for path in paths}
    for path, page in pages.items():
        check_social_images(page, SITE + path, mount.parent)
        check_ems_positioning(page, path)
        check_workflow_autoplay(page, path)
    pages[BASE + "404.html"] = Page((mount / "404.html").read_text())
    check_ems_overview(pages[BASE + "ems/"], EMS_EMAIL)
    check_product_schema(pages[BASE + "ems/"], SITE + BASE + "ems/")
    check_eam_overview(pages[BASE + "eam/"])
    check_eam_landing_pages(pages)
    for path in EAM_CAMPAIGNS:
        check_eam_campaign(pages[path], path, EAM_EMAIL)
    check_contact_us(pages[BASE], EMS_EMAIL, 1)
    for path, product in ((EAM_PRICING, "EAM"), (FSM_PRICING, "FSM")):
        check_pricing_enquiry(pages[path], product)
        check_text_rotation(pages[path], f"{product.lower()}-pricing-messages", 3000)
    for slug in PRODUCT_NAMES:
        check_application_sections(pages[f"{BASE}{slug}/"], slug)
    for path in EAM_TOPICS:
        check_topic_sections(pages[path], path, "eam")
    check_fsm_pages(pages, "mailto:connect@procitec.in?subject=Procitec%20FSM%20demo%20or%20onboarding")
    assert BASE in pages[BASE + "404.html"].values("a", "href")
    for slug, subject in (("ems", "EMS%20enquiry"), ("fsm", "FSM%20demo%20or%20onboarding"),
                          ("dashflow", "DashFlow%20demo%20or%20onboarding")):
        contact = "mailto:connect@procitec.in?subject=Procitec%20" + subject
        assert contact in pages[BASE].main_links and contact in pages[BASE + slug + "/"].main_links, (slug, contact)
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
    check_text_interactions(mount, pages, url_prefix=BASE)
    print(f"Verified the standalone application mount, {len(paths)} pages, its 404, redirects and enquiry links.")


def assert_static_redirect(file, target):
    page = Page(file.read_text())
    assert page.values("meta", "content", **{"http-equiv": "refresh"}) == [f"0;url={target}"], file
    assert page.values("meta", "content", name="robots") == ["noindex"], file
    assert page.values("link", "href", rel="canonical") == [SITE + target], file
    assert page.values("a", "href") == [target], file
    assert page.values("link", "href", rel="stylesheet"), f"{file}: unstyled fallback link"


def check_text_interactions(output, pages, *, url_prefix="/"):
    """Verify shared text rules and guard against common local overrides."""
    assets = {path.relative_to(output).as_posix(): path.read_text() for path in output.rglob("*.css")}
    styles = dict(assets)
    links_by_page = {}
    text_classes = set()
    for url, page in pages.items():
        links_by_page[url] = set()
        for href in filter(None, page.values("link", "href", rel="stylesheet")):
            target = urlsplit(urljoin(SITE + url, href))
            if target.hostname == "procitec.in" and target.path.startswith(url_prefix):
                links_by_page[url].add(unquote(target.path.removeprefix(url_prefix)))
        for tag, attrs in page.tags:
            classes = (attrs.get("class") or "").split()
            if tag in {"a", "summary"} and "ui-button" not in classes:
                text_classes.update(name.lower() for name in classes)
        utilities = {name.rsplit(":", 1)[-1].strip("!") for _, attrs in page.tags
                     for name in (attrs.get("class") or "").split()}
        assert "underline" not in utilities, f"{url}: underline utility applied"
        styles[url] = "\n".join(re.findall(r"<style\b[^>]*>(.*?)</style>", page.html, re.S) +
                                [attrs["style"] for _, attrs in page.tags if attrs.get("style")])
    styles = {name: re.sub(r"\s*([,;{}>])\s*", r"\1", css.lower()) for name, css in styles.items()}
    css = "\n".join(set(styles.values()))
    for token, expected in (("accent", "#e1511b"), ("portal-green", "#287500")):
        values = set(re.findall(rf"--color-{token}-base\s*:\s*([^;}}]+)", css))
        assert values == {expected}, f"Expected {expected} for the {token} token, got {values}"

    no_underline = re.compile(r"a\[href\]\{text-decoration:none;?\}")
    color_only = (
        "a[href]:not(:where(.ui-button,.brand-link,:has(>[data-card]))):is(:hover,:focus-visible),"
        "main summary:is(:hover,:focus-visible)"
    )
    shared_rule = re.compile(re.escape(color_only) + r"\{color:var\(--color-accent-base\);?\}")
    shared_assets = {name for name in assets if shared_rule.search(styles[name]) and no_underline.search(styles[name])}
    assert shared_assets, (
        "Text links and disclosures must use the shared color-only hover and focus rule"
    )
    for url, links in links_by_page.items():
        assert links & shared_assets, f"{url}: missing shared text interaction stylesheet"

    assert re.search(r":has\(:where\(\[aria-current\]\)\)\{color:var\(--color-portal-green-base\);?\}", css), (
        "Current header links must use green at rest"
    )
    product_css = re.sub(r"\[data-astro-cid-[\w-]+\]", "", css)
    assert re.search(
        r"\.product-menu-links a\[aria-current\][^{]*\{[^{}]*"
        r"&:not\(:hover,:focus-visible\)\{color:var\(--color-portal-green-base\);?\}", product_css
    ), "Current product links must use green at rest"

    accent = r"(?:#e1511b\b|var\(--color-accent-base\))"
    bottom_edge = re.compile(
        rf"(?:border-(?:bottom|block-end)(?:-color)?)\s*:[^;{{}}]*{accent}"
        rf"|(?:box-shadow|--tw-inset-shadow)\s*:(?=[^;{{}}]*{accent})[^;{{}}]*\binset\s+0(?:px)?\s+-"
    )
    interaction = re.compile(r"(?<!\\):(?:hover|focus-visible)\b")
    text_selector = re.compile(
        r"(?:^|[\s>+~,(])(?:a|summary)(?=$|[\s.#\[>,+~:)])|(?:^|[\s>+~])\*?:focus-visible\b"
    )
    css_class = re.compile(r"\.((?:\\.|[-\w])+)")
    outline_reset = re.compile(r"(?:^|;)outline(?:-style|-width)?\s*:\s*(?:none\b|0(?:px|em|rem)?(?=[ !;]|$))")
    for name, style in styles.items():
        # Tailwind emits an abbreviation default and may emit an unused utility.
        style = style.replace("abbr:where([title]){text-decoration:underline dotted}", "")
        style = style.replace(".underline{text-decoration-line:underline}", "")
        assert not re.search(r"text-decoration(?:-line)?\s*:[^;{}]*\bunderline\b", style), f"{name}: underline style"
        assert not bottom_edge.search(style), f"{name}: orange bottom-edge accent"
        for selector, declarations in re.findall(r"([^{}]+)\{([^{}]*)\}", style):
            selector = selector.replace(":not(:hover,:focus-visible)", "")
            if not interaction.search(selector):
                continue
            classes = {value.replace("\\", "") for value in css_class.findall(selector)}
            if not text_selector.search(selector) and classes.isdisjoint(text_classes):
                continue
            if re.search(r"\ba(?:\[href\])?\.ui-button\b", selector):
                continue
            for value in re.findall(r"(?:^|;)color\s*:\s*([^;]+)", declarations):
                assert value.removesuffix("!important").strip() in {"#e1511b", "var(--color-accent-base)"}, (
                    f"{name}: conflicting interaction text color in {selector}"
                )
            assert not outline_reset.search(declarations), f"{name}: suppressed text focus outline in {selector}"
    print("Verified shared text interaction styles.")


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
        article = next(node for doc in pages[path].json_ld for node in doc["@graph"] if node["@type"] == ["Article", "TechArticle"])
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
    assert paths == CORPORATE_PATHS | APPLICATION_PATHS | APP_DETAIL_PATHS | EAM_TOPICS.keys() | article_paths | original_paths | category_paths, "Unexpected or missing portal route"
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
        page = pages[path] = Page(html)
        if path not in EAM_CAMPAIGNS:
            assert shared_header_and_footer(html, path) == shared_layout, f"{path}: header or footer differs from the homepage"
            assert page.values("use", "href").count(site_logo + "#procitec-mark") == 2, path
            for mode in ("desktop", "mobile"):
                panel = f"{mode}-enghub-links"
                assert page.values("button", "aria-controls", **{"aria-controls": panel, "aria-label": "EngHub submenu"}) == [panel], path
                assert page.values("div", "id", id=panel) == [panel], path
        check_ems_positioning(page, path)
        check_workflow_autoplay(page, path)
        resource = path.startswith("/enghub/")
        themed_elements = [name for name, attrs in page.tags if "data-resource-theme" in attrs]
        assert themed_elements == (["main"] if resource else []), path
        if path == "/":
            check_homepage_workflow(page)
        elif path == BASE:
            workflow_slugs = ("eam", "fsm", "ems", "dashflow")
            assert page.color_scopes() == [
                *(("section", slug) for slug in workflow_slugs),
                *(("div", slug) for slug in PRODUCT_NAMES),
            ], path
            workflow_links = [f"{BASE}{slug}/" for slug in workflow_slugs]
            assert page.main_links[:len(workflow_links)] == workflow_links, "Incorrect directory workflow links"
        else:
            assert page.color_scopes() == ([("main", PAGE_COLOR_THEMES[path])] if path in PAGE_COLOR_THEMES else []), path
        favicon = "/apps/icons/procitec-monochrome.svg" if resource else site_logo
        assert page.values("link", "href", rel="icon") == [favicon], path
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
        if resource:
            active = "page" if path == "/enghub/" else "location"
            assert page.values("a", "aria-current", href="/enghub/", **{"aria-current": active}) == [active, active], path
        if path == "/enghub/":
            assert page.main_links == [*ENGHUB_DIRECTORIES, "/enghub/guides/meter-reading-checklist/",
                                       "/enghub/tools/peak-demand-calculator/", "/enghub/editorial-policy/"], path
        if path in ENGHUB_DIRECTORIES:
            assert page.main_links.count("/enghub/") == 1, (path, "Missing link back to EngHub")
        if path in {"/enghub/insights/", "/enghub/resources/"}:
            assert article_paths.intersection(page.main_links), (path, "Missing published guide links")
        if path == "/":
            assert page.values("meta", "content", property="og:title") == ["Industrial Technology & Digitalization | Procitec"]
            hero = re.search(r'<section\b[^>]*aria-labelledby="home-title"[^>]*>.*?</section>', html, re.S)
            assert hero, "Missing homepage hero"
            hero_page = Page(hero[0])
            assert hero_page.values("a", "href") == ["/apps/", "/contact/#project-enquiry"], (
                "The homepage hero must link to Applications and the project enquiry"
            )
            check_text_rotation(hero_page, "home-capabilities", 3000)
            nodes = [node for document in page.json_ld for node in document["@graph"]]
            company, = [node for node in nodes if node["@type"] == "Organization"]
            website, = [node for node in nodes if node["@type"] == "WebSite"]
            assert company["url"] == website["url"] == url and company["@id"] == url + "#organization"
            assert website["@id"] == url + "#website" and website["publisher"] == {"@id": company["@id"]}
            assert company["name"] == website["name"] == "Procitec" and company["legalName"] in html
            assert "tel:" + company["telephone"] in page.values("a", "href")
            assert "mailto:" + company["email"] in page.values("a", "href")
            assert company["address"]["@type"] == "PostalAddress" and company["address"]["addressCountry"] == "IN"
            assert APPLICATION_PATHS <= set(page.main_links), "Missing homepage application links"
            assert company["legalName"] == "PROCITEC SOLUTIONS PRIVATE LIMITED" and company["foundingDate"] == "2021"
            assert company["identifier"]["value"] == "U31909PN2021PTC206943" and company["taxID"] == "27AAMCP5355J1ZW"
            about = (DIST / "about/index.html").read_text().partition("<main")[2].partition("</main>")[0]
            for value in (company["legalName"], company["foundingDate"], company["taxID"], company["identifier"]["value"], *company["sameAs"]):
                assert value in about, f"About is missing organization detail {value}"
        elif path == "/contact/":
            assert any(node.get("@type") == "ContactPage" and node.get("url") == url
                       for doc in page.json_ld for node in doc["@graph"]), url
            check_contact_us(page, EMS_EMAIL, 1)
            for slug in ("eam", "fsm", "dashflow"):
                href, = page.values("a", "href", id=slug + "-enquiry")
                assert href.startswith("mailto:connect@procitec.in?subject=Procitec%20" + PRODUCT_NAMES[slug]), href
        elif path in article_paths:
            nodes = [node for document in page.json_ld for node in document["@graph"]]
            articles = [node for node in nodes if node.get("@type") == ["Article", "TechArticle"] and node.get("url") == url]
            assert len(articles) == 1, f"{url}: expected one guide schema node with Article and TechArticle types"
            article = articles[0]
            assert article["publisher"] == {"@id": SITE + "/#organization"}
            assert not {"datePublished", "dateModified", "author", "reviewedBy"}.intersection(article), url
            assert not re.search(r"<time\b|originally published|last updated|last reviewed|article:(published|modified)_time", html, re.I), url
            policy = "/enghub/editorial-policy/"
            assert page.main_links.count(policy) == 1 and policy in html.partition("</article>")[2], url
            trail, = [node["itemListElement"] for node in nodes if node["@type"] == "BreadcrumbList"]
            assert [entry["item"] for entry in trail] == [SITE + "/", SITE + "/enghub/", SITE + "/enghub/guides/", url], url
        elif path == BASE:
            check_contact_us(page, EMS_CONTACT, 1)
            check_directory_schema(page)
            check_app_breadcrumbs(page, url)
            assert APPLICATION_PATHS <= set(page.values("a", "href")), "Missing application directory links"
        elif path in EAM_CAMPAIGNS:
            check_eam_campaign(page, path, "/contact/#eam-enquiry")
        elif path == EAM_LANDING_PAGES:
            assert page.values("meta", "content", property="og:title") == ["Landing Pages | Procitec EAM"]
        elif path in (EAM_PRICING, FSM_PRICING):
            product_path = path.removesuffix("pricing/")
            product_name = product_path.strip("/").split("/")[-1].upper()
            check_pricing_enquiry(page, product_name)
            check_text_rotation(page, f"{product_name.lower()}-pricing-messages", 3000)
            check_app_breadcrumbs(page, url, (product_name, SITE + product_path), ("Pricing", url))
            assert product_path in page.main_links, f"Pricing must link back to {product_name}"
        elif path in EAM_TOPICS:
            check_app_breadcrumbs(page, url, ("EAM", SITE + "/apps/eam/"), (EAM_TOPICS[path], url))
            check_topic_sections(page, path, "eam")
            questions = [node for doc in page.json_ld for node in doc["@graph"] if node.get("@type") == "FAQPage"]
            assert len(questions) == 1 and questions[0]["mainEntity"], (path, "Missing topic FAQs")
        elif path.startswith(BASE) and path not in FSM_TOPICS:
            check_product_schema(page, url)
            check_application_sections(page, path.strip("/").rsplit("/", 1)[-1])
            if path == "/apps/ems/":
                check_ems_overview(page, EMS_CONTACT)
            if path == "/apps/fsm/":
                image_extensions = (".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg")
                assert not any(urlsplit(href).path.lower().endswith(image_extensions) for href in page.main_links), "FSM images must display inline without full-size links"
        elif path not in FSM_TOPICS:
            for document in page.json_ld:
                assert any(node.get("url") == url for node in document["@graph"]), url
        if path == "/apps/eam/":
            check_eam_overview(page)
        eam_menus = re.findall(r'<nav\b[^>]*aria-label="EAM navigation"[^>]*>.*?</nav>', html, re.S)
        if path not in {FSM_OVERVIEW, *FSM_TOPICS, FSM_PRICING}:
            assert not re.search(r'<nav\b[^>]*aria-label="FSM navigation"', html), (path, "Unexpected FSM navigation")
        assert len(eam_menus) == int(path in EAM_CONTENT_PATHS or path in (EAM_PRICING, EAM_LANDING_PAGES)), (path, "Unexpected EAM menu count")
        if eam_menus:
            menu = Page(eam_menus[0])
            links = menu.values("a", "href")
            assert [href for href in links if "#" not in href] == ["/apps/eam/", *EAM_TOPICS, EAM_PRICING], (path, "Incorrect EAM menu pages")
            if path == EAM_LANDING_PAGES:
                assert menu.values("a", "href", **{"aria-current": "location"}) == [EAM_USE_CASES]
            else:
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
    check_eam_landing_pages(pages)
    check_fsm_pages(pages, "/contact/#fsm-enquiry")
    for path, page in pages.items():
        refs = page.values("a", "href") + page.values("link", "href") + page.values("img", "src")
        refs += [src for src in page.values("script", "src") if src]
        for srcset in page.values("img", "srcset") + page.values("source", "srcset"):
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
    error_pages = check_error_documents(shared_layout)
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
        article = next(node for doc in pages[path].json_ld for node in doc["@graph"] if node["@type"] == ["Article", "TechArticle"])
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
    check_text_interactions(DIST, pages | error_pages)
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
