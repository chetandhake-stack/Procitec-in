import unittest

from report_engagement import report


def hit(path, referrer="-", status=200):
    return f'127.0.0.1 - - [time] "GET {path} HTTP/1.1" {status} 120 "{referrer}" "browser"'


class EngagementTest(unittest.TestCase):
    def test_attribution(self):
        for referrer, tag, expected in [
            ("https://www.chatgpt.com/", "", "chatgpt.com"),
            ("-", "chatgpt.com", "chatgpt.com"),
            ("https://example.org/", "claude.ai", "claude.ai"),
            ("https://[invalid", "perplexity.ai", "perplexity.ai"),
            ("https://claude.ai/", "claude.ai", "claude.ai"),
            ("https://claude.ai/", "chatgpt.com", "claude.ai"),
            ("https://chatgpt.com.example.org/", "unknown", None),
            ("-", "", None),
        ]:
            with self.subTest(referrer=referrer, tag=tag):
                result = report([hit("/apps/ems/?utm_source=" + tag, referrer)])
                self.assertEqual(result, {("ai_referral_page_request", expected): 1} if expected else {})

    def test_event_and_asset_boundaries(self):
        lines = [
            hit("/apps/engagement.txt?action=email_click&topic=ems", "https://chatgpt.com/"),
            hit("/apps/engagement.txt?action=product_click&topic=eam"),
            hit("/apps/engagement.txt?action=email_click&topic=unknown"),
            hit("/apps/assets/chart.jpg?utm_source=chatgpt.com"),
            hit("/apps/ems/?utm_source=chatgpt.com", status=404),
            hit("/apps/ems/?utm_source=chatgpt.com", status=304),
        ]
        self.assertEqual(report(lines), {
            ("email_click", "ems"): 1, ("product_click", "eam"): 1,
            ("ai_referral_page_request", "chatgpt.com"): 1,
        })


if __name__ == "__main__":
    unittest.main()
