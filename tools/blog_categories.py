"""Blog categories (owner, 2026-12-21: "categorize each blog"). content/blog-categories.json gives every post one of six
categories (its path without /reno/). This writes them everywhere a post's category shows:
  - each post page: the badge under the title and WordPress's category-<slug> class (lib/data/posts.ts reads both)
  - the new Reno articles (content/extra/reno-posts.json, "category")
  - every post card in the stored pages (<span class="post-category">)
  - the blog filter: public/wp/blog.json and public/wp/reno/blog.json, one list per category, and the filter buttons
    of /blog/ and /reno/blog/ (content/live-pages/blog/*.json)
  - the CMS's file of each copied post (content/blog-posts/), unless its category was changed in the CMS: that one stays
A featured post keeps its "Featured" badge. Safe to re-run. usage: blog_categories.py REPO
"""
import glob, json, os, re, sys

REPO = sys.argv[1]
J = lambda *p: os.path.join(REPO, *p)
CATS = json.load(open(J("content", "blog-categories.json")))
ORDER = ["Cost & Financing", "Laws & Permits", "Design & Floor Plans", "Planning & Building", "Rental & Investment", "Family & Retirement"]
slug = lambda c: re.sub(r"[^a-z0-9]+", "-", c.lower()).strip("-")
key = lambda href: "/" + re.sub(r"^(https?://[^/]+)?/(reno/)?", "", href).lstrip("/")
esc = lambda s: s.replace("&", "&amp;")
changed = 0


def write(fp, old, new):
    global changed
    if new != old:
        open(fp, "w").write(new); changed += 1


# 1. post pages (main and Reno copies) and 3. post cards in every stored page
pages = {**json.load(open(J("content/wp/pages.json"))), **json.load(open(J("content/wp/pages-reno.json")))}
ids = {p: v["id"] for p, v in pages.items() if isinstance(v, dict) and "single-post" in v.get("bodyClass", "")}
card = re.compile(r'(<article>\s*<a href="([^"]+)">(?:(?!</article>).)*?<span class="post-category">)([^<]*)(</span>)', re.S)
for fp in sorted(set(glob.glob(J("content/wp/html/**/*.html"), recursive=True) + glob.glob(J("content/local/**/*.html"), recursive=True))):
    html = open(fp).read()
    new = card.sub(lambda m: m.group(1) + esc(CATS.get(key(m.group(2)), m.group(3).replace("&amp;", "&"))) + m.group(4), html)
    open(fp, "w").write(new) if new != html else None
    changed += new != html
posts = {json.load(open(f))["path"]: f for f in glob.glob(J("content/blog-posts/*/*.json"))}
for p, pid in ids.items():
    cat = CATS.get(key(p))
    fp = J("content/wp/html", pid + ".html")
    if not cat or not os.path.exists(fp):
        continue
    html = open(fp).read()
    was = re.search(r'<span class="post-badge category">([^<]*)</span>', html)
    if p in posts and was:
        raw = open(posts[p]).read(); d = json.loads(raw)
        if d["category"] == was.group(1).replace("&amp;", "&") != cat:
            d["category"] = cat
            write(posts[p], raw, json.dumps(d, ensure_ascii=False, indent=2) + "\n")
    new = re.sub(r'<span class="post-badge category">[^<]*</span>', f'<span class="post-badge category">{esc(cat)}</span>', html, count=1)
    head = re.match(r"\s*<div\b[^>]*>", new).group(0)
    cls = re.sub(r"\bcategory-(?!featured\b)[a-z0-9-]+", "", head)
    cls = re.sub(r'(class="[^"]*?)\s*(")', lambda m: m.group(1).rstrip() + f" category-{slug(cat)}" + m.group(2), cls, count=1)
    new = new.replace(head, re.sub(r"  +", " ", cls), 1)
    write(fp, html, new)

# 2. the new Reno articles
fp = J("content/extra/reno-posts.json"); raw = open(fp).read(); data = json.loads(raw)
for e in data:
    if CATS.get(key(e["path"])):
        e["category"] = CATS[key(e["path"])]
write(fp, raw, json.dumps(data, ensure_ascii=False, indent=2) + ("\n" if raw.endswith("\n") else ""))

# 4. the blog filter lists and buttons
for site in ("", "reno"):
    fp = J("public/wp", site, "blog.json"); raw = open(fp).read(); lists = json.loads(raw)
    allhtml = card.sub(lambda m: m.group(1) + esc(CATS.get(key(m.group(2)), m.group(3))) + m.group(4), lists["all"])
    arts = re.findall(r"<article>.*?</article>", allhtml, re.S)
    out = {"all": allhtml}
    for c in ORDER:
        out[slug(c)] = "".join(a for a in arts if f'<span class="post-category">{esc(c)}</span>' in a)
    if lists.get("featured"):
        out["featured"] = lists["featured"]
    write(fp, raw, json.dumps(out, ensure_ascii=False))
    lp = J("content/live-pages/blog", ("reno-" if site else "") + "blog.json")
    if os.path.exists(lp):
        raw = open(lp).read(); d = json.loads(raw)
        def fix(o):
            if isinstance(o, dict):
                if isinstance(o.get("topics"), list):
                    o["topics"] = [{"value": "all", "label": "All Articles"}] + [{"value": slug(c), "label": c} for c in ORDER if out[slug(c)]] + ([{"value": "featured", "label": "Featured"}] if out.get("featured") else [])
                for v in o.values(): fix(v)
            elif isinstance(o, list):
                for v in o: fix(v)
        fix(d)
        write(lp, raw, json.dumps(d, ensure_ascii=False, indent=1) + ("\n" if raw.endswith("\n") else ""))
print("blog categories: files changed", changed)
