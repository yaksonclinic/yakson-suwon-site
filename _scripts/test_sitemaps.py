"""Validate both generated sitemaps and their public HTML destinations."""
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

site = Path("_site")
prefix = "https://yaksonclinic.github.io/yakson-suwon-site/"
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
xml_urls = [node.text for node in ET.parse(site / "sitemap.xml").findall("s:url/s:loc", ns)]
text_urls = (site / "sitemap-pages.txt").read_text(encoding="utf-8").splitlines()
assert xml_urls and text_urls, "Empty sitemap"
assert len(text_urls) == len(set(text_urls)), "Duplicate text sitemap URL"
assert all(url and url.startswith(prefix) for url in xml_urls + text_urls), "Unexpected sitemap origin or path"
expected = {
    url for url in xml_urls
    if (urlsplit(url).path.endswith("/") or urlsplit(url).path.endswith(".html"))
    and not Path(urlsplit(url).path).name.startswith("google")
}
assert set(text_urls) == expected, f"Sitemap mismatch; missing {expected-set(text_urls)}, unexpected {set(text_urls)-expected}"
for url in text_urls:
    relative = url[len(prefix):]
    target = site / relative
    if url.endswith("/"):
        target /= "index.html"
    assert target.is_file(), f"Missing sitemap destination: {url}"
for required in (prefix, prefix + "treatment/", prefix + "articles/", prefix + "location/"):
    assert required in text_urls, f"Missing important page: {required}"
print(f"Validated {len(xml_urls)} XML entries and {len(text_urls)} public HTML destinations in the fallback sitemap.")
