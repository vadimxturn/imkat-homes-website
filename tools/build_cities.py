"""Render every city page from content/cities/cities.json + content/cities/template.html.

- Existing city pages: the captured body is replaced by the new design (URL, title, description, schema kept).
- New cities: a page entry is added to pages.json (cloned from an existing city page) plus its HTML file.
- Also writes content/cms/city-template-main.json: the same design with the per-city markers left in,
  for the CMS renderer (shared pieces such as reviews, FAQ, calculator, models and projects baked in).
Usage: python3 tools/build_cities.py <repo>   (runs after the other build steps)
"""
import html as H
import json, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
QUOTE = "#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D"
WP = os.path.join(REPO, "content", "wp")
cities = json.load(open(os.path.join(REPO, "content", "cities", "cities.json")))
tpl = open(os.path.join(REPO, "content", "cities", "template.html")).read()
pages = json.load(open(os.path.join(WP, "pages.json")))
cards = json.load(open(os.path.join(REPO, "public", "wp", "cards.json")))

# shared pieces, taken from a page that already has them (FAQ, reviews, calculator)
src_meta = pages["/cities/auburn-adu-builder/"]
src = BeautifulSoup(open(os.path.join(WP, "html", src_meta["id"] + ".html")).read(), "html.parser")
REVIEWS = str(src.select_one(".imk-rev") or "")
FAQ = str(src.select_one(".imk-faq") or "")
CALC = str(src.select_one(".imk-calc") or "")
MODELS = '<div class="models-wrapper models-grid city-models">' + "".join(m["html"] for m in cards["models"][:6]) + "</div>"
by_name = {c["name"]: c for c in cities}


def projects_for(city):
    near = {x["name"] for x in cities if x["county"] == city["county"]}
    first = [p for p in cards["projects"] if any(n in p["html"] for n in near)]
    rest = [p for p in cards["projects"] if p not in first]
    return '<div class="projects-wrapper">' + "".join(p["html"] for p in (first + rest)[:6]) + "</div>"


def nearby(city):
    paths = {c["path"]: c for c in cities}
    return "".join(f'<li><a href="{p}">{H.escape(paths[p]["name"])}</a></li>' for p in city["nearby"] if p in paths)


def fill(t, c, shared=True):
    rep = {
        "{{CITY}}": H.escape(c["name"]), "{{COUNTY}}": H.escape(c["county"]), "{{REGION}}": H.escape(c["region"]), "{{HERO}}": c["hero"],
        "{{INTRO}}": H.escape(c["intro"]), "{{TRUSTED}}": H.escape(c["trusted"]), "{{REGULATIONS}}": H.escape(c["regulations"]),
        "{{OPT_DETACHED}}": H.escape(c["opt_detached"]), "{{OPT_ATTACHED}}": H.escape(c["opt_attached"]), "{{OPT_GARAGE}}": H.escape(c["opt_garage"]),
        "{{ESTIMATE}}": H.escape(c["estimate"]), "{{PROCESS}}": H.escape(c["process"]), "{{REASONS}}": H.escape(c["reasons"]),
        "{{CTA}}": H.escape(c["cta"]), "{{NEARBY}}": nearby(c), "{{PROJECTS}}": projects_for(c),
    }
    for k, v in rep.items():
        t = t.replace(k, v)
    return t


def shared(t):
    return (t.replace("{{QUOTE}}", QUOTE).replace("{{REVIEWS}}", REVIEWS).replace("{{FAQ}}", FAQ)
             .replace("{{CALC}}", CALC).replace("{{MODELS}}", MODELS))


base = shared(tpl)
shell_html = open(os.path.join(WP, "html", src_meta["id"] + ".html")).read()
faq_schema = next((x for x in src_meta.get("schema", []) if "FAQPage" in x), None)

done = new = 0
for c in cities:
    body = fill(base, c)
    meta = pages.get(c["path"])
    if meta is None:  # new city page
        meta = {k: v for k, v in src_meta.items()}
        meta.update({
            "id": "cities-" + c["slug"], "title": c["title"], "description": c["description"], "ogImage": c["hero"],
            "bodyClass": src_meta["bodyClass"].replace("postid-26338", "postid-new"),
            "schema": ([faq_schema] if faq_schema else []) + [json.dumps({
                "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "name": "IMKAT Homes",
                "url": "https://imkatconstruction.com" + c["path"], "telephone": "+1-916-702-7802",
                "areaServed": {"@type": "City", "name": f'{c["name"]}, CA'}, "description": c["description"]})],
        })
        pages[c["path"]] = meta
        new += 1
        page_html = shell_html
    else:
        page_html = open(os.path.join(WP, "html", meta["id"] + ".html")).read()
    s = BeautifulSoup(page_html, "html.parser")
    root = s.find(attrs={"data-elementor-type": True})
    root.clear()
    root["class"] = [x for x in (root.get("class") or []) if x != "imk-svc"] + ["imk-svc", "imk-city"]
    root["data-imk-custom"] = "1"
    root.append(BeautifulSoup(body, "html.parser"))
    open(os.path.join(WP, "html", meta["id"] + ".html"), "w").write(str(s))
    done += 1

json.dump(pages, open(os.path.join(WP, "pages.json"), "w"), ensure_ascii=False)
os.makedirs(os.path.join(REPO, "content", "cms"), exist_ok=True)
# CMS template: the page shell + design with per-city markers; PROJECTS default baked in
ts = BeautifulSoup(shell_html, "html.parser")
troot = ts.find(attrs={"data-elementor-type": True})
troot.clear()
troot["class"] = [x for x in (troot.get("class") or []) if x != "imk-svc"] + ["imk-svc", "imk-city"]
troot["data-imk-custom"] = "1"
troot.append(BeautifulSoup("@@BODY@@", "html.parser"))
tmeta = {k: src_meta[k] for k in ("css", "globalCss", "wpBase", "header", "footer", "popups", "site", "bodyClass") if k in src_meta}
tmeta.update({"html": str(ts).replace("@@BODY@@", base), "referencePath": "/cities/auburn-adu-builder/",
              "projects": '<div class="projects-wrapper">' + "".join(p["html"] for p in cards["projects"][:6]) + "</div>",
              "faqSchema": faq_schema})
json.dump(tmeta, open(os.path.join(REPO, "content", "cms", "city-template-main.json"), "w"), ensure_ascii=False)
# CMS import data (POST /cms-import/?kind=cities)
FIELDS = ("intro", "trusted", "regulations", "opt_detached", "opt_attached", "opt_garage", "estimate", "process", "reasons", "cta")
imp = []
for i, c in enumerate(cities):
    m = pages.get(c["path"], {})
    imp.append({"name": c["name"], "slug": c["slug"], "county": c["county"], "region": c["region"], "order": i,
                "heroImage": {"url": c["hero"], "alt": f'ADU built by IMKAT Homes near {c["name"]}, CA'},
                **{k: c[k] for k in FIELDS}, "nearby": [p.strip("/").split("/")[-1] for p in c["nearby"]],
                "seo": {"metaTitle": m.get("title") or c["title"], "metaDescription": m.get("description") or c["description"],
                        "ogImage": m.get("ogImage") or c["hero"], "schema": m.get("schema") or []},
                "wpPath": c["path"]})
json.dump(imp, open(os.path.join(REPO, "content", "cms", "import-cities-main.json"), "w"), ensure_ascii=False)
print(f"city pages: {done} rendered, {new} new")

# ---- list the new cities wherever cities are listed (main site only)
import glob
newc = [c for c in cities if c["isNew"]]
ARROW = '<svg fill="none" height="20" viewBox="0 0 20 20" width="20" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M15.4143 5.76188L5.34257 15.8337L4.16406 14.6552L14.2358 4.58337L15.4143 5.76188Z" fill="white" fill-rule="evenodd"></path><path clip-rule="evenodd" d="M5.83594 4.16663H15.8359V14.1666H14.1693V5.83329H5.83594V4.16663Z" fill="white" fill-rule="evenodd"></path></svg>'
listed = 0
for fp in glob.glob(os.path.join(WP, "html", "*.html")):
    raw = open(fp).read()
    if "adu-cities-dir__grid" not in raw and "imk-areas__grid" not in raw:
        continue
    s = BeautifulSoup(raw, "html.parser")
    changed = False
    for grid in s.select(".adu-cities-dir__grid"):
        for c in newc:
            if grid.find("a", href=c["path"]):
                continue
            grid.append(BeautifulSoup(f'<div class="model-city-item adu-cities-dir__card" data-city="{c["slug"].replace("-adu-builder", "")}"><div class="model-city-image"><img alt="{H.escape(c["name"])}" src="{c["hero"]}" loading="lazy"/></div><div class="model-city-meta"><div class="model-city-title-wrapper"><h3 class="model-city-title">{H.escape(c["name"])}, CA</h3><div class="model-city-link-wrapper"><a aria-label="{H.escape(c["name"])}" href="{c["path"]}">{ARROW}</a></div></div></div></div>', "html.parser"))
            changed = True
    for grid in s.select(".imk-areas__grid"):
        if "/reno/" in str(grid):
            continue
        for c in newc:
            if grid.find("a", href=c["path"]):
                continue
            grid.append(BeautifulSoup(f'<li><a class="imk-areas__chip" href="{c["path"]}">{H.escape(c["name"])}<span aria-hidden="true">→</span></a></li>', "html.parser"))
            changed = True
        items = sorted(grid.find_all("li", recursive=False), key=lambda li: li.get_text().lower())
        for li in items:
            grid.append(li.extract())
        cnt = grid.find_parent("section").select_one(".imk-areas__count b")
        if cnt:
            cnt.string = str(len(items))
    if changed:
        open(fp, "w").write(str(s))
        listed += 1
print("city lists updated:", listed)
