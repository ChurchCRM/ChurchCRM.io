#!/usr/bin/env python3
"""Parse the sitemap index and all locale sitemaps produced by Hugo."""

from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

PUBLIC = Path("public")
NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9",
      "xhtml": "http://www.w3.org/1999/xhtml"}

index = ET.parse(PUBLIC / "sitemap.xml")
children = index.findall("sm:sitemap/sm:loc", NS)
assert children, "Sitemap index has no child sitemaps"

count = 0
for child in children:
    path = PUBLIC / urlsplit(child.text).path.lstrip("/")
    sitemap = ET.parse(path)
    urls = sitemap.findall("sm:url", NS)
    assert urls, f"{path} has no URL entries"
    for url in urls:
        loc = url.findtext("sm:loc", namespaces=NS)
        assert loc and not loc.endswith("index.html"), f"Invalid URL in {path}: {loc}"
        assert not urlsplit(loc).path.startswith("/demo/"), f"Demo redirect in {path}: {loc}"
        alternates = {link.attrib["hreflang"]: link.attrib["href"]
                      for link in url.findall("xhtml:link", NS)}
        if alternates:
            assert alternates.get("x-default") == alternates.get("en", loc), (
                f"Incorrect x-default in {path} for {loc}: {alternates}"
            )
            assert loc in alternates.values(), f"Missing self-reference in {path}: {loc}"
        count += 1

print(f"Parsed sitemap index and {len(children)} child sitemaps ({count} URLs).")
