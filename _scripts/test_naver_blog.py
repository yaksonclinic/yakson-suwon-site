import unittest
from refresh_naver_blog import parse
from xml.sax.saxutils import escape

def item(i, title=None, host="blog.naver.com", author="yakson17"):
    return f"""<item><author>{author}</author><title>{escape(title or '공개 건강정보 '+str(i))}</title>
    <link>https://{host}/yakson17/{i}?fromRss=true</link><pubDate>Fri, 25 Dec 2026 10:00:00 +0900</pubDate></item>"""

def feed(items, channel="https://blog.naver.com/yakson17"):
    return ("<rss><channel><link>"+channel+"</link>"+"".join(items)+"</channel></rss>").encode()

class Tests(unittest.TestCase):
    def test_valid_and_filtered(self):
        rows = [item(i) for i in range(10,16)] + [item(99,"완치 보장"), item(98,host="bad.example"), item(97,author="other"), item(16,"<script>test</script>"), item(15)]
        data = parse(feed(rows))
        self.assertEqual(len(data),6)
        self.assertEqual(data[0]["url"],"https://blog.naver.com/yakson17/15")
        self.assertEqual(data[0]["date"],"2026-12-25")
    def test_fail_closed(self):
        for raw in [b"<html/>", feed([item(1)]), feed([item(i) for i in range(6)], "https://example.com"), b"<!DOCTYPE rss><rss/>"]:
            with self.assertRaises(ValueError):
                parse(raw)

if __name__ == "__main__":
    unittest.main()
