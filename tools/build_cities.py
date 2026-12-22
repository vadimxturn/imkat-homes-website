"""Render every city page from content/cities/cities.json + content/cities/template.html.

- Existing city pages: the captured body is replaced by the new design (URL, title, description, schema kept).
- New cities: a page entry is added to pages.json (cloned from an existing city page) plus its HTML file.
- Also writes content/cms/city-template-main.json: the same design with the per-city markers left in,
  for the CMS renderer (shared pieces such as reviews, FAQ, calculator, models and projects baked in).
Usage: python3 tools/build_cities.py <repo>   (runs after the other build steps)
"""
import html as H
import json, os, re, sys, urllib.parse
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


ICONS = [
    '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    '<path d="M2 12 8 7l6 5"/><path d="M4 11v9h8v-9"/><path d="M14 12l4-3 4 3v8h-8"/>',
    '<path d="M3 10 12 4l9 6v10H3z"/><path d="M7 20v-7h10v7M7 16h10"/>',
    '<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 13h16"/>',
]


def option_link(title):
    t = title.lower()
    if "garage" in t:
        return "/garage-conversion-cost-сalifornia/", "Learn more →"
    if "detached" in t or "cottage" in t:
        return "/detached-adu/", "Learn more →"
    return "/adu-models/", "See models →"


def options_html(opts):
    out = []
    for i, o in enumerate(opts):
        href, label = option_link(o["title"])
        out.append(f'<li><span class="imk-svc-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{ICONS[i % len(ICONS)]}</svg></span><h3>{H.escape(o["title"])}</h3><p>{H.escape(o["text"])}</p><a class="imk-svc__link" href="{href}">{label}</a></li>')
    return "".join(out)


RULE_WORDS = ("regulat", "rule", "requirement", "permit", "approval", "zoning", "code")
RULES_LIST = ('<ul class="imk-svc-benefits"><li><strong>Plans that meet local code</strong><span>Size, setbacks, height and parking checked before we draw.</span></li>'
              '<li><strong>Permits handled for you</strong><span>We prepare the drawings and work with the city through approval.</span></li></ul>')


def map_data(c):
    paths = {x["path"]: x for x in cities}
    near = [{"name": paths[p]["name"], "lat": paths[p]["lat"], "lng": paths[p]["lng"], "url": p} for p in c["nearby"] if p in paths]
    return (H.escape(json.dumps({"name": c["name"], "lat": c["lat"], "lng": c["lng"]}), quote=True),
            H.escape(json.dumps(near), quote=True))


def fill(t, c, shared=True):
    rep = {
        "{{CITY}}": H.escape(c["name"]), "{{COUNTY}}": H.escape(c["county"]), "{{REGION}}": H.escape(c["region"]), "{{HERO}}": c["hero"],
        "{{INTRO}}": H.escape(c["intro"]), "{{TRUSTED}}": H.escape(c["trusted"]), "{{REGULATIONS}}": H.escape(c["regulations"]),
                "{{ESTIMATE}}": H.escape(c["estimate"]), "{{PROCESS}}": H.escape(c["process"]), "{{REASONS}}": H.escape(c["reasons"]),
        "{{CTA}}": H.escape(c["cta"]), "{{NEARBY}}": nearby(c), "{{PROJECTS}}": projects_for(c),
        "{{H_HERO}}": H.escape(c["h_hero"]), "{{PROJECTS_TEXT}}": H.escape(c["projects_text"]), "{{H_TRUSTED}}": H.escape(c["h_trusted"]), "{{H_OPTIONS}}": H.escape(c["h_options"]),
        "{{OPTIONS_LEAD}}": H.escape(c["options_lead"]), "{{OPTIONS}}": options_html(c["options"]), "{{H_ESTIMATE}}": H.escape(c["h_estimate"]),
        "{{H_RULES}}": H.escape(c["h_rules"]), "{{RULES_EXTRA}}": RULES_LIST if any(w in c["h_rules"].lower() for w in RULE_WORDS) else "",
        "{{H_PROCESS}}": H.escape(c["h_process"]), "{{H_REASONS}}": H.escape(c["h_reasons"]), "{{H_CTA}}": H.escape(c["h_cta"]),
        "{{HERO_CHECKS}}": "".join(f"<li>{H.escape(x)}</li>" for x in c["hero_checks"]),
        "{{STATS}}": "".join(f'<li><strong>{H.escape(x["value"])}</strong><span>{H.escape(x["label"])}</span></li>' for x in c["stats"]),
    }
    rep["{{MAP_Q}}"] = urllib.parse.quote_plus(f'{c["name"]}, CA')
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
              "faqSchema": faq_schema, "rulesList": RULES_LIST})
json.dump(tmeta, open(os.path.join(REPO, "content", "cms", "city-template-main.json"), "w"), ensure_ascii=False)
# CMS import data (POST /cms-import/?kind=cities)
FIELDS = ("intro", "trusted", "regulations", "estimate", "process", "reasons", "cta", "options", "options_lead", "hero_checks", "stats", "lat", "lng",
          "h_hero", "projects_text", "h_trusted", "h_options", "h_estimate", "h_rules", "h_process", "h_reasons", "h_cta")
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
