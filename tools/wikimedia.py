#!/usr/bin/env python3
"""Fetch one image from Wikimedia Commons and prepare it for web/img/.

Usage:  python3 tools/wikimedia.py --title "File:Heart diagram-en.svg" --name r001-heart
Prints a JSON line with the metadata needed for pics.js / image_sources.json.

Only accepts public-domain or Creative-Commons images. Downloads the 1200px
thumbnail and converts it to JPEG (SVG/PNG thumbs come back as PNG).
"""
import argparse, html, json, re, subprocess, sys, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
HEAD = {"User-Agent": "reelwise-local/1.0 (local build script)"}


def strip(h):
    return re.sub(r"<[^>]+>", "", h or "").strip()


def fetch_json(params):
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers=HEAD)
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.load(r)


ap = argparse.ArgumentParser()
ap.add_argument("--title", required=True)
ap.add_argument("--name", required=True)
ap.add_argument("--out", default="web/img")
a = ap.parse_args()

title = a.title if a.title.startswith("File:") else "File:" + a.title
d = fetch_json({"action": "query", "format": "json", "titles": title,
                "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata",
                "iiurlwidth": "1200"})
pages = d["query"]["pages"]
page = next(iter(pages.values()))
if "imageinfo" not in page:
    sys.exit(f"no image for {title}: {page}")
ii = page["imageinfo"][0]
em = ii.get("extmetadata", {})
lic = strip(em.get("LicenseShortName", {}).get("value"))
artist = strip(em.get("Artist", {}).get("value")) or strip(em.get("Credit", {}).get("value"))
mime = ii.get("mime", "")
page_url = ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{title.replace(' ', '_')}"

ok_lic = any(k in lic.lower() for k in ("public domain", "cc0", "cc by", "cc-by", "creative commons"))
if not ok_lic:
    sys.exit(f"license not usable: {lic!r}")
if "non-free" in lic.lower() or "fair use" in lic.lower():
    sys.exit(f"non-free license: {lic!r}")

thumb = ii.get("thumburl") or ii.get("url")
raw = urllib.request.urlopen(urllib.request.Request(thumb, headers=HEAD), timeout=60).read()

tmp = f"/tmp/{a.name}.dl"
with open(tmp, "wb") as f:
    f.write(raw)
out = f"{a.out}/{a.name}.jpg"
subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "90",
                tmp, "--out", out], check=True, capture_output=True)
info = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", out],
                      capture_output=True, text=True).stdout
w = int(re.search(r"pixelWidth: (\d+)", info).group(1))
h = int(re.search(r"pixelHeight: (\d+)", info).group(1))
ar = round(w / h, 4)

# Normalise a couple of verbose public-domain artist credits.
if artist.startswith("Mikael Häggström"):
    artist = "Mikael Häggström"
credit = f"{artist} · {lic} · Wikimedia Commons"

meta = {"title": title, "thumb": thumb, "w": w, "h": h, "mime": mime,
        "lic": lic, "artist": artist, "page": page_url, "name": a.name,
        "file": f"img/{a.name}.jpg", "ar": ar, "credit": credit}
print(json.dumps(meta, ensure_ascii=False))
print(f"wrote {out}  {w}x{h}  ar={ar}", file=sys.stderr)
