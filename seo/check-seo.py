#!/usr/bin/env python3
"""CargoUncle SEO consistency checker. Standard library only.

Offline: python3 seo/check-seo.py
Live:   python3 seo/check-seo.py --live [--origin https://cargouncle.com]
"""
import argparse
import json
import re
import sys
import time
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROD = "https://cargouncle.com"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
errors, warnings = [], []
def error(msg): errors.append(msg)
def warn(msg): warnings.append(msg)

def locations(path, expected):
    try:
        root = ET.parse(path).getroot()
    except Exception as exc:
        error(f"{path.name}: invalid XML ({exc})")
        return []
    if not root.tag.endswith(expected):
        error(f"{path.name}: expected {expected}, got {root.tag}")
    return [e.text.strip() for e in root.findall(".//s:loc", NS) if e.text and e.text.strip()]

def offline():
    robots = (ROOT / "robots.txt").read_text(encoding="utf-8")
    sitemap_lines = re.findall(r"(?im)^sitemap:\s*(\S+)", robots)
    if sitemap_lines != [PROD + "/sitemap-index.xml"]:
        error("robots.txt: expected only the sitemap-index.xml Sitemap directive")
    if re.search(r"(?im)^disallow:\s*/\s*$", robots):
        error("robots.txt: Disallow: / blocks the whole site")

    index = locations(ROOT / "sitemap-index.xml", "sitemapindex")
    child_files = ["sitemap.xml", "sitemap-cities.xml", "sitemap-routes.xml"]
    for name in child_files:
        if PROD + "/" + name not in index:
            error(f"sitemap-index.xml: missing {name}")
    for url in index:
        if url not in [PROD + "/" + name for name in child_files]:
            error(f"sitemap-index.xml: unexpected child sitemap {url}")

    all_urls, seen = [], set()
    for name in child_files:
        for url in locations(ROOT / name, "urlset"):
            if url in seen:
                error(f"duplicate sitemap URL: {url}")
            seen.add(url); all_urls.append(url)
            if not url.startswith(PROD + "/"):
                error(f"{name}: unexpected host or scheme: {url}")
            if "?" in url or "#" in url or url.endswith("/index.html"):
                error(f"{name}: non-canonical URL format: {url}")

    route_data = json.loads((ROOT / "seo/priority-routes.json").read_text(encoding="utf-8"))
    sitemap_routes = set(re.findall(r"/routes/([a-z-]+)-goods-transport\.html", " ".join(all_urls)))
    built_routes = {f"{a}-to-{b}".lower().replace("bengaluru", "bangalore")
                    for a, b in route_data.get("built_routes", [])}
    for route in sorted(sitemap_routes - built_routes):
        error(f"route in sitemap missing from built_routes: {route}")
    for route in sorted(built_routes - sitemap_routes):
        error(f"built route missing from sitemap: {route}")

    link_script = (ROOT / "seo-internal-links.js").read_text(encoding="utf-8")
    sitemap_paths = {u.replace(PROD, "") for u in all_urls}
    for target in set(re.findall(r"['\"](/[a-z0-9/_.-]*)['\"]", link_script)):
        if target not in sitemap_paths:
            error(f"internal link target is not in sitemap: {target}")
    print(f"Offline: {len(all_urls)} sitemap URLs checked")

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""; self.in_title = False; self.h1 = 0
        self.canonical = None; self.description = None; self.robots = ""
        self.og_image = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "h1": self.h1 += 1
        elif tag == "title": self.in_title = True
        elif tag == "link" and (a.get("rel") or "").lower() == "canonical":
            self.canonical = a.get("href")
        elif tag == "meta":
            key = (a.get("name") or a.get("property") or "").lower()
            if key == "description": self.description = a.get("content", "")
            elif key == "robots": self.robots = (a.get("content") or "").lower()
            elif key == "og:image": self.og_image = True
    def handle_endtag(self, tag):
        if tag == "title": self.in_title = False
    def handle_data(self, data):
        if self.in_title: self.title += data

def live(origin, delay):
    urls = []
    for name in ["sitemap.xml", "sitemap-cities.xml", "sitemap-routes.xml"]:
        urls.extend(locations(ROOT / name, "urlset"))
    titles, descriptions = {}, {}
    for url in urls:
        target = origin.rstrip("/") + url[len(PROD):]
        try:
            req = urllib.request.Request(target, headers={"User-Agent": "CargoUncle-SEO-Check/1.0"})
            with urllib.request.urlopen(req, timeout=20) as response:
                body = response.read().decode("utf-8", "replace")
                xrobots = response.headers.get("X-Robots-Tag", "").lower()
        except urllib.error.HTTPError as exc:
            error(f"{url}: HTTP {exc.code}"); time.sleep(delay); continue
        except Exception as exc:
            error(f"{url}: request failed ({exc})"); time.sleep(delay); continue
        page = Page(); page.feed(body)
        if "noindex" in page.robots + xrobots: error(f"{url}: noindex directive")
        if page.canonical != url: error(f"{url}: canonical is {page.canonical!r}")
        title = page.title.strip(); desc = (page.description or "").strip()
        if not title: error(f"{url}: missing title")
        elif len(title) > 65: warn(f"{url}: title is {len(title)} characters")
        if not desc: error(f"{url}: missing meta description")
        elif len(desc) > 165: warn(f"{url}: meta description is {len(desc)} characters")
        if page.h1 != 1: error(f"{url}: found {page.h1} H1 tags; expected one")
        if not page.og_image: warn(f"{url}: no og:image")
        if title in titles: error(f"{url}: duplicate title also used by {titles[title]}")
        if desc and desc in descriptions: error(f"{url}: duplicate description also used by {descriptions[desc]}")
        titles.setdefault(title, url); descriptions.setdefault(desc, url)
        time.sleep(delay)
    print(f"Live: {len(urls)} sitemap URLs checked at {origin}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", action="store_true")
    parser.add_argument("--origin", default=PROD)
    parser.add_argument("--delay", type=float, default=0.25)
    args = parser.parse_args()
    offline()
    if args.live: live(args.origin, args.delay)
    for message in warnings: print("WARN ", message)
    for message in errors: print("ERROR", message)
    print(f"\n{len(errors)} error(s), {len(warnings)} warning(s)")
    sys.exit(1 if errors else 0)
