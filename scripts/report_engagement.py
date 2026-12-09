"""Summarize Procitec engagement and identifiable AI referrals from combined access logs on stdin."""
from collections import Counter
import re
import sys
from urllib.parse import parse_qs, urlsplit

REQUEST = re.compile(r'"GET ([^ ]+) HTTP/[\d.]+" (\d{3}) [\d-]+ "([^"]*)"')
PRODUCTS = {"eam", "ems", "fsm", "dashflow"}
AI_SOURCES = {"chatgpt.com", "perplexity.ai", "gemini.google.com", "copilot.microsoft.com", "claude.ai"}


def ai_source(referrer, query):
    try:
        url = urlsplit(referrer)
        host = url.hostname if url.scheme in {"https", "http"} else None
    except ValueError:
        host = None
    source = (host or "").removeprefix("www.")
    if source in AI_SOURCES:
        return source
    tagged = parse_qs(query).get("utm_source", [""])[0].lower().removeprefix("www.")
    return tagged if tagged in AI_SOURCES else None


def report(lines):
    counts = Counter()
    for line in lines:
        request = REQUEST.search(line)
        if not request or request[2] not in {"200", "304"}:
            continue
        try:
            target = urlsplit(request[1])
        except ValueError:
            continue
        if target.path == "/apps/engagement.txt":
            query = parse_qs(target.query)
            action, topic = query.get("action", [""])[0], query.get("topic", [""])[0]
            if ((action == "product_click" and topic in PRODUCTS)
                    or (action == "email_click" and topic in PRODUCTS | {"general", "project"})):
                counts[action, topic] += 1
        elif target.path.endswith("/"):
            source = ai_source(request[3], target.query)
            if source:
                counts["ai_referral_page_request", source] += 1
    return counts


if __name__ == "__main__":
    print("measure\ttopic_or_source\tcount")
    for (measure, topic), count in sorted(report(sys.stdin).items()):
        print(measure, topic, count, sep="\t")
