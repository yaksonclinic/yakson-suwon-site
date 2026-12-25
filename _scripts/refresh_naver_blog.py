"""Refresh only the public title/date/link list from the clinic's official RSS."""
import argparse
import json
import re
import sys
from datetime import timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

FEED = "https://rss.blog.naver.com/yakson17.xml"
OUT = Path("_data/naver_blog.json")
LIMIT = 6
# Conservative screening, not a substitute for medical advertising review.
RISK = re.compile(r"완치|100\s*%|무조건|부작용\s*없|효과\s*보장|최고|유일|명가|치료\s*후기|환자.{0,8}(사례|이야기|후기)|여성분\s*이야기|남성분\s*이야기|전후\s*사진|[0-9]+\s*%|최저가|무료\s*치료|특효|즉시\s*치료")

def parse(raw):
    if len(raw) > 5_000_000 or b"<!DOCTYPE" in raw.upper() or b"<!ENTITY" in raw.upper():
        raise ValueError("Invalid or oversized RSS")
    root = ET.fromstring(raw)
    channel = root.find("channel")
    if root.tag != "rss" or channel is None:
        raise ValueError("Not a valid RSS channel")
    channel_url = urlsplit(channel.findtext("link", ""))
    if channel_url.scheme != "https" or channel_url.netloc != "blog.naver.com" or channel_url.path.rstrip("/") != "/yakson17":
        raise ValueError("Unexpected channel identity")
    entries = {}
    for item in channel.findall("item"):
        title = " ".join(item.findtext("title", "").split())
        url = urlsplit(item.findtext("link", ""))
        if url.scheme != "https" or url.netloc != "blog.naver.com" or not re.fullmatch(r"/yakson17/\d+", url.path):
            continue
        if not title or len(title) > 180 or any(c in title for c in "<>{}") or RISK.search(title):
            continue
        if item.findtext("author", "") != "yakson17":
            continue
        try:
            dt = parsedate_to_datetime(item.findtext("pubDate", ""))
            if dt.tzinfo is None:
                continue
            dt = dt.astimezone(timezone(timedelta(hours=9)))
        except (ValueError, TypeError, OverflowError):
            continue
        link = "https://blog.naver.com" + url.path
        entries[link] = (dt, {"title": title, "date": dt.date().isoformat(), "url": link})
    result = [e for _, e in sorted(entries.values(), key=lambda v: (v[0], v[1]["url"]), reverse=True)[:LIMIT]]
    if len(result) < LIMIT:
        raise ValueError("Too few valid posts: retain last verified data")
    return result

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--probe", action="store_true")
    args = p.parse_args()
    with urlopen(Request(FEED, headers={"User-Agent": "YaksonClinicRSS/1.0", "Accept": "application/rss+xml, application/xml, text/xml"}), timeout=30) as response:
        if response.geturl() != FEED:
            raise ValueError("Unexpected RSS redirect")
        posts = parse(response.read(5_000_001))
    if not args.probe:
        content = json.dumps(posts, ensure_ascii=False, indent=2) + "\n"
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != content:
            OUT.parent.mkdir(exist_ok=True)
            tmp = OUT.with_suffix(".tmp")
            tmp.write_text(content, encoding="utf-8")
            tmp.replace(OUT)
    print(f"Verified {len(posts)} official public titles, newest: {posts[0]['date']}")

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"RSS refresh failed; published data was not replaced: {exc}", file=sys.stderr)
        sys.exit(1)
