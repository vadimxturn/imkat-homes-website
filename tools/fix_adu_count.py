"""One ADU count across the site: every "150+ / 200+ / over 200 ADUs ..." claim becomes 250 (owner, 2026-12-13).

Runs in tools/build_all.sh right after the pages are rebuilt, and can be run on its own.
Only ADU counts change; project counts ("4,500+ projects") and review counts stay as written.
Skips files locked by another session (see HANDOFF.md).
Usage: python3 tools/fix_adu_count.py <repo>
"""
import glob, json, os, re, sys

REPO = sys.argv[1]
COUNT = "250"
SKIP = {"content/package-pages.json"}  # locked by session B
SKIP_PREFIX = ("content/extra/reno-",)    # locked by session B (their values already say 250+)

RULES = [
    # "150+ ADUs", "200+ ADU permits", "200+ backyard homes", "150+&nbsp;ADUs"
    (re.compile(r"\b(?:150|200)\+((?:\s|&nbsp;|\\u00a0)?(?:custom\s)?(?:ADUs?|[Bb]ackyard [Hh]omes)\b)"), COUNT + r"+\1"),
    # "over 200 ADUs", "more than 200 ADUs", "Over 150 ADUs"
    (re.compile(r"\b([Oo]ver|[Mm]ore than) (?:150|200) (ADUs?|backyard homes)\b"), r"\1 " + COUNT + r" \2"),
    # landing pages: "<span ...>200+</span> ADUs Completed", "200+ California families", "Trusted by 200+ homeowners"
    (re.compile(r"\b(?:150|200)\+(</span>\s*ADUs?\b)"), COUNT + r"+\1"),
    (re.compile(r"\b(?:150|200)\+( (?:[A-Za-z]+ ){0,3}(?:[Ff]amilies|[Hh]omeowners|[Cc]lients)\b)"), COUNT + r"+\1"),
]


def fix_text(s):
    n = 0
    for rx, rep in RULES:
        s, k = rx.subn(rep, s)
        n += k
    return s, n


def fix_stats(obj):
    """city data: {"value": "150+", "label": "ADUs completed"} -> 250+"""
    n = 0
    if isinstance(obj, dict):
        if isinstance(obj.get("value"), str) and re.fullmatch(r"(?:150|200)\+", obj["value"]) and "ADU" in str(obj.get("label", "")):
            obj["value"] = COUNT + "+"
            n += 1
        for v in obj.values():
            n += fix_stats(v)
    elif isinstance(obj, list):
        for v in obj:
            n += fix_stats(v)
    return n


def fix_counters(s):
    """Elementor number counters next to an ADU label: data-to-value="200" -> 250"""
    n = 0

    def rep(m):
        nonlocal n
        block = m.group(0)
        if "ADU" not in block and "Projects Completed" not in block:
            return block
        n += 1
        return re.sub(r'data-to-value="(?:150|200)"', f'data-to-value="{COUNT}"', block, count=1)

    s = re.sub(r'<div class="elementor-counter">.{0,1200}?</div>\s*</div>', rep, s, flags=re.S)
    return s, n


patterns = [
    "content/wp/html/**/*.html", "content/wp/*.json", "content/cities/*", "content/custom/**/*.html", "content/overrides/**/*.html",
    "content/extra/*.json", "content/local/**/*", "content/landing/**/*", "content/cms/*.json",
    "public/wp/cards.json", "public/wp/reno/cards.json", "public/wp/blog.json", "public/wp/reno/blog.json",
    "lib/moreCities.js", "tools/extract_cities.py",
]
total, files = 0, 0
for pat in patterns:
    for fp in glob.glob(os.path.join(REPO, pat), recursive=True):
        rel = os.path.relpath(fp, REPO).replace(os.sep, '/')  # SKIP uses '/', Windows gives '\\'
        if not os.path.isfile(fp) or rel in SKIP or rel.startswith(SKIP_PREFIX):
            continue
        raw = open(fp, encoding="utf-8", errors="surrogateescape").read()
        new, n = fix_text(raw)
        new, c = fix_counters(new)
        n += c
        if rel.endswith("cities.json"):
            try:
                data = json.loads(new)
                k = fix_stats(data)
                if k:
                    n += k
                    new = json.dumps(data, ensure_ascii=False, indent=1 if rel.startswith("content/cities") else None)
            except ValueError:
                pass
        if new != raw:
            open(fp, "w", encoding="utf-8", errors="surrogateescape").write(new)
            total += n
            files += 1
print(f"ADU count set to {COUNT}: {total} changes in {files} files")
