"""Convert the captured WordPress/Elementor site into static assets for the Next.js app.

Outputs (inside the Next.js repo):
  public/wp/fonts/*            font files (self-hosted, no CORS issues)
  public/wp/css/global.css     CSS shared by every page, in original order
  public/wp/css/p/<id>.css     page-specific CSS (Elementor post-XXXX.css etc.)
  content/wp/shell.json        header, footer, popups HTML
  content/wp/pages.json        per-page meta + html file id
  content/wp/html/<id>.html    page body HTML
"""
import base64, hashlib, html as htmlmod, json, os, re, sys
from collections import Counter
from urllib.parse import urlparse, unquote

SRC, REPO = sys.argv[1], sys.argv[2]
DYN = sys.argv[3] if len(sys.argv) > 3 else None
# SITE: "main" (imkatconstruction.com) or a WordPress multisite sub-site such as "reno" (/reno/)
SITE = sys.argv[4] if len(sys.argv) > 4 else "main"
ORIGIN = "https://imkatconstruction.com"
SUF = "" if SITE == "main" else "-" + SITE          # pages-reno.json, shell-reno.json, paths-reno.json
WEB = "/wp" if SITE == "main" else "/wp/" + SITE      # public URL base for this site's assets
KEY = "" if SITE == "main" else SITE + ":"           # namespace for header/footer/popup keys
HTML_SUB = "" if SITE == "main" else SITE + "/"      # content/wp/html/<site>/...

d = json.load(open(SRC))
dyn = json.load(open(DYN)) if DYN and os.path.exists(DYN) else {"popups": {}, "ajax": {}, "parts": {}, "map": {}, "css": {}, "inline": {}}
# extra capture: header/footer variants + their CSS
d["css"].update(dyn.get("css", {}))
extra_inline = dict(dyn.get("inline", {}))
d["inline"].update(extra_inline)

pub = os.path.join(REPO, "public", WEB.strip("/"))
for sub in ("fonts", "css/p", "css/f"):
    os.makedirs(os.path.join(pub, sub), exist_ok=True)
os.makedirs(os.path.join(REPO, "content", "wp", "html", HTML_SUB), exist_ok=True)

# ---------- fonts ----------
font_map = {}
for url, b64 in d["fonts"].items():
    base = os.path.basename(urlparse(url).path)
    name = hashlib.sha1(url.encode()).hexdigest()[:8] + "-" + re.sub(r"[^A-Za-z0-9._-]", "_", base)
    open(os.path.join(pub, "fonts", name), "wb").write(base64.b64decode(b64))
    font_map[url] = WEB + "/fonts/" + name

FONT_RE = re.compile(r"url\((['\"]?)(https?:[^'\")]+?\.(?:woff2?|ttf|otf|eot))((?:[?#][^'\")]*)?)\1\)")


def fix_css(text):
    def sub(m):
        url = m.group(2)
        local = font_map.get(url)
        if not local:
            return m.group(0)
        return f'url("{local}{m.group(3) if m.group(3).startswith("#") else ""}")'
    text = FONT_RE.sub(sub, text)
    # protocol-relative + http assets
    text = text.replace("url(//", "url(https://")
    return text


# ---------- css split ----------
pages = d["pages"]
n = len(pages)
use = Counter(u for p in pages.values() for u in p["css"])
iuse = Counter(k for p in pages.values() for k in p["inline"])
home = pages["/" if SITE == "main" else f"/{SITE}/"]
global_css = [u for u in home["css"] if use[u] == n]
global_inline = [k for k in home["inline"] if iuse[k] == n]

# popups used site-wide (estimate, mobile menu, brochure) need their CSS globally
always_popup_css = [u for u in d["css"] for i in ("6531", "128", "5650") if u.endswith(f"/elementor/css/post-{i}.css")]
for u in always_popup_css:
    if u not in global_css and u in d["css"]:
        global_css.append(u)


def bundle(urls, inline_keys):
    parts = []
    for u in urls:
        if u in d["css"]:
            parts.append(f"/* {u.replace(ORIGIN, '')} */\n" + fix_css(d["css"][u]))
    for k in inline_keys:
        if k in d["inline"]:
            parts.append(f"/* inline {k} */\n" + fix_css(d["inline"][k]))
    return "\n".join(parts)


# Shell inline styles (header/footer custom CSS) live in captured inline map but not page lists; include all inline
# styles that appear on every page plus a tiny reset for our wrapper.
open(os.path.join(pub, "css", "global.css"), "w").write(bundle(global_css, global_inline + [k for k in extra_inline if k not in global_inline]))

# ---------- link rewriting ----------
built = set(pages.keys())
# pages built for the other sites (so cross-site links stay on the new site)
for fn in os.listdir(os.path.join(REPO, "content")):
    if fn.startswith("paths") and fn.endswith(".json") and fn != f"paths{SUF}.json":
        built |= set(json.load(open(os.path.join(REPO, "content", fn))))


def map_href(h):
    h = htmlmod.unescape(h)
    if not h.startswith(ORIGIN):
        return h
    path = h[len(ORIGIN):] or "/"
    if path.startswith("/sitemap_index.xml"):
        return "/sitemap.xml"
    clean = unquote(path.split("#")[0].split("?")[0])
    if not clean.endswith("/"):
        clean += "/"
    if clean in built:
        return path
    if path.startswith("/wp-content/"):
        return h  # uploads stay on WordPress/S3
    return h  # not rebuilt yet -> live WordPress page


def unlazy(s):
    # WP Rocket lazyload: <img src="data:..." data-lazy-src="real"> -> real src
    def img(m):
        tag = m.group(0)
        if "data-lazy-src" in tag:
            tag = re.sub(r'\ssrc="data:[^"]*"', "", tag)
            tag = tag.replace("data-lazy-src=", "src=").replace("data-lazy-srcset=", "srcset=").replace("data-lazy-sizes=", "sizes=")
        return tag
    s = re.sub(r"<img\b[^>]*>", img, s)
    # above-the-fold images marked high priority must not be lazy-loaded (LCP)
    s = re.sub(r"<img\b[^>]*fetchpriority=\"high\"[^>]*>", lambda m: m.group(0).replace(' loading="lazy"', ' loading="eager"'), s)
    s = re.sub(r"<script\b[^>]*>.*?</script>", "", s, flags=re.S)
    s = re.sub(r"<noscript\b[^>]*>.*?</noscript>", "", s, flags=re.S)
    return s


def fix_html(s):
    s = unlazy(s)
    s = re.sub(r'href="([^"]*)"', lambda m: 'href="' + htmlmod.escape(map_href(m.group(1)), quote=True) + '"', s)
    s = s.replace("<i-style></i-style>", "")
    # elementor "invisible" entrance animations would hide content without Elementor JS
    s = re.sub(r'\belementor-invisible\b', '', s)
    return s


# ---------- popups referenced per page ----------
# Live WordPress only prints the popups a page can open, so render the same set per page
# (always the estimate form + mobile menu, plus any popup linked from the page, its header/footer,
# or from another included popup).
ACTION_RE = re.compile(r"elementor-action(?:%3A|:)action(?:%3D|=)popup(?:%3A|:)open(?:%26|&amp;|&)settings(?:%3D|=)([A-Za-z0-9%+/=]+)")


def popup_refs(html):
    ids = set()
    for m in ACTION_RE.finditer(html):
        try:
            j = json.loads(base64.b64decode(unquote(m.group(1)) + "=="))
            if j.get("id"):
                ids.add(str(j["id"]))
        except Exception:
            pass
    return ids


all_popups = dict(d["shell"].get("popups", {}))
all_popups.update(dyn.get("popups", {}))
all_parts = dyn.get("parts") or {}


def popups_for(html, header, footer):
    want = {"6531", "128"} | popup_refs(html) | popup_refs(all_parts.get(header, "")) | popup_refs(all_parts.get(footer, ""))
    todo = list(want)
    while todo:
        for i in popup_refs(all_popups.get(todo.pop(), "")):
            if i not in want:
                want.add(i)
                todo.append(i)
    return sorted(i for i in want if i in all_popups)


# ---------- pages ----------
meta = {}
for i, (path, p) in enumerate(sorted(pages.items())):
    pid = "home" if path in ("/", f"/{SITE}/") else re.sub(r"[^a-z0-9]+", "-", path.strip("/").lower()).strip("-") or f"p{i}"
    page_css = [u for u in p["css"] if u not in global_css]
    page_inline = [k for k in p["inline"] if k not in global_inline]
    css_files = []
    for u in page_css:
        if u not in d["css"]:
            continue
        name = re.sub(r"[^a-z0-9]+", "-", urlparse(u).path.lower()).strip("-")[-60:] + ".css"
        fpath = os.path.join(pub, "css", "f", name)
        if not os.path.exists(fpath):
            open(fpath, "w").write(fix_css(d["css"][u]))
        css_files.append(WEB + "/css/f/" + name)
    inline_text = bundle([], page_inline)
    if inline_text.strip():
        css_files.append(f"{WEB}/css/p/{pid}.css")
        open(os.path.join(pub, "css", "p", pid + ".css"), "w").write(inline_text)
    open(os.path.join(REPO, "content", "wp", "html", HTML_SUB + pid + ".html"), "w").write(fix_html(p["html"]))
    m = re.search(r"\b(page-id-\d+|postid-\d+)\b", p["bodyClass"])
    meta[path] = {
        "id": HTML_SUB + pid,
        "site": SITE,
        "wpBase": WEB,
        "globalCss": WEB + "/css/global.css",
        "title": htmlmod.unescape(p["title"]),
        "description": htmlmod.unescape(p["desc"]),
        "ogImage": p.get("ogImage", ""),
        "robots": p.get("robots", ""),
        "schema": [s for s in p["schema"] if s.strip()],
        "bodyClass": p["bodyClass"],
        "css": css_files,
        "header": "h" + (dyn.get("map", {}).get(path, {}).get("header") or "88"),
        "footer": "f" + (dyn.get("map", {}).get(path, {}).get("footer") or "759"),
    }
    meta[path]["popups"] = [KEY + i for i in popups_for(p["html"], meta[path]["header"], meta[path]["footer"])]
    meta[path]["header"] = KEY + meta[path]["header"]
    meta[path]["footer"] = KEY + meta[path]["footer"]
json.dump(meta, open(os.path.join(REPO, "content", "wp", f"pages{SUF}.json"), "w"), ensure_ascii=False, indent=0)

# ---------- shell ----------
popups = dict(d["shell"].get("popups", {}))
popups.update(dyn.get("popups", {}))
parts = dyn.get("parts") or {"h88": d["shell"]["header"], "f759": d["shell"]["footer"]}
shell = {
    "parts": {KEY + k: fix_html(v) for k, v in parts.items()},
    "popups": {KEY + k: fix_html(v) for k, v in popups.items()},
    "bodyClass": d["shell"]["bodyClass"],
}
json.dump(shell, open(os.path.join(REPO, "content", "wp", f"shell{SUF}.json"), "w"), ensure_ascii=False)

# popup css for popups beyond the always-on ones is already in the page css of pages that use them.
json.dump(dyn.get("ajax", {}), open(os.path.join(pub, "ajax.json"), "w"), ensure_ascii=False)
json.dump(sorted(pages.keys()), open(os.path.join(REPO, "content", f"paths{SUF}.json"), "w"), ensure_ascii=False)

sizes = {
    "global.css": os.path.getsize(os.path.join(pub, "css", "global.css")),
    "fonts": len(font_map),
    "pages": len(meta),
    "popups": list(popups.keys()),
    "ajax": len(dyn.get("ajax", {})),
}
print(json.dumps(sizes))
