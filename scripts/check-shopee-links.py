"""Check the Shopee destinations in the static export after npm run build."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


OUT = Path(__file__).resolve().parents[1] / "out"
ITEMS = {
    "gu-nguyen-ban": "12046686445",
    "gu-sanh-dieu": "24574043252",
    "gu-phe-manh": "24921955372",
    "gu-hoan-hao": "25921951082",
    "cold-brew-hoa-dat": "26356135165",
    "cold-brew-huong-rung": "28756129794",
    "gu-ca-tinh": "24173369770",
    "micro-lot-farm": None,
}


class Links(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.links = []
        self.in_main = False
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        if tag == "main":
            self.in_main = True
        if tag == "a":
            self.links.append((dict(attrs).get("href", ""), self.in_main))

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False


def check(path, slug, homepage=False):
    links = Links(path).links
    item = ITEMS[slug]
    found = False
    for url, in_main in links:
        if homepage and not in_main:
            continue
        if urlsplit(url).hostname == "shopee.vn":
            if not item or not url.endswith(f"-i.573276615.{item}"):
                return f"{path}: incorrect Shopee destination {url}"
            found |= in_main
    if item and not found:
        return f"{path}: missing main purchase link"
    if not item and ("/#phieu-yeu-cau-lo-nho", True) not in links:
        return f"{path}: missing sample request link"


if __name__ == "__main__":
    pages = {p.parent.name: p for p in (OUT / "san-pham").glob("*/index.html")}
    if pages.keys() != ITEMS.keys():
        raise SystemExit(f"Check export or product IDs: {pages.keys() ^ ITEMS.keys()}")
    results = [check(path, slug) for slug, path in pages.items()]
    results.append(check(OUT / "index.html", "gu-nguyen-ban", homepage=True))
    errors = [message for message in results if message]
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Shopee links OK on the homepage and {len(pages)} product pages.")
