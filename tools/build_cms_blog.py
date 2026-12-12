"""Prepare the blog for the CMS.

1. content/cms/post-template-<site>.json — the site's Elementor blog template with markers where the
   CMS fills in a post (badge, date, title, featured image, body, related posts).
2. content/cms/import-<site>.json — every captured WordPress post split into CMS fields
   (sections of text / image / custom-HTML blocks) for the one-time import.

usage: build_cms_blog.py REPO
"""
import json, os, re, sys
from datetime import datetime
from bs4 import BeautifulSoup, NavigableString

REPO = sys.argv[1]
SITES = {"main": ("pages.json", ""), "reno": ("pages-reno.json", "/reno")}
W = {"badge": "04d5c97", "date": "0fd5869", "title": "e3557eb", "featured": "c95e554", "body": "38afeb2", "related": "b7c9339"}
COMPLEX = {"table", "div", "select", "details", "svg", "button", "iframe", "form", "input", "script", "figure", "video"}
out_dir = os.path.join(REPO, "content", "cms")
os.makedirs(out_dir, exist_ok=True)


def soup_of(meta):
    return BeautifulSoup(open(os.path.join(REPO, "content", "wp", "html", meta["id"] + ".html")).read(), "html.parser")


def blocks_from(section_text):
    blocks, buf = [], []

    def flush():
        html = "".join(str(x) for x in buf).strip()
        if re.sub(r"<p>(\s|&nbsp;|\xa0)*</p>", "", html).strip():
            blocks.append({"blockType": "text", "html": html})
        buf.clear()

    for node in list(section_text.children):
        if isinstance(node, NavigableString):
            if node.strip():
                buf.append(node)
            continue
        imgs = node.find_all("img") if node.name != "img" else [node]
        text_wo_img = node.get_text("", strip=True) if node.name != "img" else ""
        if imgs and not text_wo_img and not (node.find_all(COMPLEX) if node.name != "img" else []):
            flush()
            for im in imgs:
                blocks.append({"blockType": "image", "url": im.get("src", ""), "alt": im.get("alt", "")})
        elif node.name in COMPLEX or node.find(COMPLEX):
            flush()
            blocks.append({"blockType": "html", "html": str(node)})
        else:
            buf.append(node)
    flush()
    return blocks


def date_iso(meta, soup):
    """the date shown on the post (WordPress site time), stored at noon UTC so it never shifts a day"""
    t = soup.find(attrs={"data-id": W["date"]})
    try:
        return datetime.strptime(t.get_text(" ", strip=True), "%B %d, %Y").replace(hour=12).isoformat() + "Z"
    except Exception:
        for s in meta.get("schema", []):
            m = re.search(r'"datePublished":"(\d{4}-\d\d-\d\d)', s)
            if m:
                return m.group(1) + "T12:00:00Z"
        return "2026-01-01T12:00:00Z"


report = {}
for site, (fn, prefix) in SITES.items():
    pages = json.load(open(os.path.join(REPO, "content", "wp", fn)))
    posts = {p: m for p, m in pages.items() if "single-post" in m["bodyClass"]}
    if not posts:
        continue
    docs = []
    for path, meta in sorted(posts.items()):
        soup = soup_of(meta)
        body = soup.find(attrs={"data-id": W["body"]})
        sections = []
        for sec in body.select("section.adu-blog-section"):
            h = sec.find(class_="blog-section-title")
            txt = sec.find(class_="section-text")
            sections.append({"title": h.get_text(" ", strip=True) if h else "", "content": blocks_from(txt) if txt else []})
        feat = soup.find(attrs={"data-id": W["featured"]})
        img = feat.find("img") if feat else None
        badge = soup.find(attrs={"data-id": W["badge"]})
        cat = (badge.get_text(" ", strip=True) if badge else "Uncategorized").lower()
        title = soup.find(attrs={"data-id": W["title"]}).get_text(" ", strip=True)
        slug = path[len(prefix):].strip("/")
        docs.append({
            "title": title,
            "slug": slug,
            "publishedAt": date_iso(meta, soup),
            "category": cat if cat in ("cost", "design", "featured", "guide", "uncategorized") else "uncategorized",
            "featuredImage": {"url": img.get("src", "") if img else "", "alt": img.get("alt", "") if img else ""},
            "sections": sections,
            "seo": {
                "metaTitle": meta["title"],
                "metaDescription": meta["description"],
                "ogImage": meta.get("ogImage", ""),
                "noindex": "noindex" in (meta.get("robots") or ""),
                "schema": meta.get("schema", []),
            },
            "wpPath": path,
        })
    json.dump(docs, open(os.path.join(out_dir, f"import-{site}.json"), "w"), ensure_ascii=False)

    # template from the most recent post
    ref_path = max(posts, key=lambda p: date_iso(posts[p], soup_of(posts[p])))
    meta = posts[ref_path]
    soup = soup_of(meta)
    for key, did in W.items():
        el = soup.find(attrs={"data-id": did})
        if key == "title":
            el.find(re.compile("^h[1-6]$")).string = f"{{{{CMS_{key.upper()}}}}}"
        elif key == "date":
            el.find("time").string = "{{CMS_DATE}}"
        elif key == "badge":
            el.find(class_="post-badge").string = "{{CMS_BADGE}}"
        elif key == "related":
            el.find(id="post-results").clear()
            el.find(id="post-results").append("{{CMS_RELATED}}")
        else:
            inner = el.find(class_="elementor-shortcode") if key == "body" else el
            inner.clear()
            inner.append(f"{{{{CMS_{key.upper()}}}}}")
    html = str(soup)
    html = re.sub(r"\bpost-\d+\b", "post-0", html)
    html = re.sub(r"\bcategory-[a-z0-9-]+\b", "category-{{CMS_CATEGORY}}", html, count=1)
    tpl = {k: meta[k] for k in ("css", "globalCss", "wpBase", "header", "footer", "popups", "site")}
    tpl["bodyClass"] = re.sub(r"postid-\d+", "postid-0", meta["bodyClass"])
    tpl["html"] = html
    tpl["referencePath"] = ref_path
    json.dump(tpl, open(os.path.join(out_dir, f"post-template-{site}.json"), "w"), ensure_ascii=False)
    nblocks = {}
    for d in docs:
        for s in d["sections"]:
            for b in s["content"]:
                nblocks[b["blockType"]] = nblocks.get(b["blockType"], 0) + 1
    report[site] = {"posts": len(docs), "template": ref_path, "blocks": nblocks,
                    "markers": re.findall(r"\{\{CMS_[A-Z]+\}\}", html)}
print(json.dumps(report, indent=1))
