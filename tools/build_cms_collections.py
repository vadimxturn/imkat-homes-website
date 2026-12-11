"""Templates + import data for CMS events and projects (both offices).

Writes content/cms/<kind>-template-<site>.json  (page html with {{MARKERS}}, card prototypes)
       content/cms/import-<kind>-<site>.json   (captured WordPress entries as CMS fields)
usage: build_cms_collections.py REPO
"""
import json, os, re, sys
from bs4 import BeautifulSoup, NavigableString

REPO = sys.argv[1]
SITES = {"main": ("pages.json", ""), "reno": ("pages-reno.json", "/reno")}
OUT = os.path.join(REPO, "content", "cms")
os.makedirs(OUT, exist_ok=True)
norm = lambda u: re.sub(r"-\d+x\d+(?=\.\w+$)", "", u or "")


def soup_of(meta):
    return BeautifulSoup(open(os.path.join(REPO, "content", "wp", "html", meta["id"] + ".html")).read(), "html.parser")


def by_id(s, i):
    return s.find(attrs={"data-id": i})


def txt(el):
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True)) if el else ""


def inner(el):
    return el.decode_contents().strip() if el else ""


def set_text(el, marker):
    """replace the first non-empty text node under el with marker"""
    for t in el.find_all(string=True):
        if t.strip() and not isinstance(t, type(None)) and t.parent.name not in ("script", "style"):
            t.replace_with(marker)
            return True
    return False


def meta_common(meta):
    return {k: meta[k] for k in ("css", "globalCss", "wpBase", "header", "footer", "popups", "site")}


def seo_of(meta):
    return {"metaTitle": meta["title"], "metaDescription": meta["description"], "ogImage": meta.get("ogImage", ""),
            "noindex": "noindex" in (meta.get("robots") or ""), "schema": meta.get("schema", [])}


report = {}

# ------------------------------------------------------------------ events
EV = {"hero": "2b6ca6f", "title": "98dcb45", "intro": "62789c8", "loc": ["b537550", "0933c43"], "start": ["50cb236", "61d7e85"],
      "end": ["78f88ec", "697414f"], "date": ["fb2ed63", "903bd76"], "map": "249c4e3"}
for site, (fn, prefix) in SITES.items():
    pages = json.load(open(os.path.join(REPO, "content", "wp", fn)))
    evs = {p: m for p, m in pages.items() if "single-event" in m["bodyClass"]}
    if not evs:
        continue
    docs = []
    for path, meta in sorted(evs.items()):
        s = soup_of(meta)
        hero = by_id(s, EV["hero"]).find("img") if by_id(s, EV["hero"]) else None
        mp = by_id(s, EV["map"])
        ifr = mp.find("iframe") if mp else None
        docs.append({
            "title": txt(by_id(s, EV["title"])),
            "slug": path[len(prefix):].strip("/").split("/", 1)[1],
            "date": txt(by_id(s, EV["date"][0])),
            "startTime": txt(by_id(s, EV["start"][0])),
            "endTime": txt(by_id(s, EV["end"][0])).lstrip("- ").strip(),
            "locationName": txt(by_id(s, EV["loc"][0])),
            "address": ifr.get("title", "") if ifr else "",
            "heroImage": {"url": hero.get("src", "") if hero else "", "alt": hero.get("alt", "") if hero else ""},
            "introHtml": inner(by_id(s, EV["intro"])),
            "seo": seo_of(meta),
            "wpPath": path,
        })
    json.dump(docs, open(os.path.join(OUT, f"import-events-{site}.json"), "w"), ensure_ascii=False)
    ref = max(evs, key=lambda p: len(open(os.path.join(REPO, "content", "wp", "html", evs[p]["id"] + ".html")).read()) if by_id(soup_of(evs[p]), EV["map"]) else 0)
    meta = evs[ref]
    s = soup_of(meta)
    by_id(s, EV["hero"]).clear(); by_id(s, EV["hero"]).append("{{HERO}}")
    set_text(by_id(s, EV["title"]), "{{TITLE}}")
    by_id(s, EV["intro"]).clear(); by_id(s, EV["intro"]).append("{{INTRO}}")
    for key, mk in (("loc", "{{LOCATION}}"), ("start", "{{START}}"), ("end", "- {{END}}"), ("date", "{{DATE}}")):
        for i in EV[key]:
            if by_id(s, i):
                set_text(by_id(s, i).find(class_="elementor-icon-box-title"), mk)
    if by_id(s, EV["map"]):
        by_id(s, EV["map"]).clear(); by_id(s, EV["map"]).append("{{MAP}}")
    html = re.sub(r"\bpostid-\d+\b", "postid-0", str(s))
    tpl = meta_common(meta)
    tpl.update(bodyClass=re.sub(r"postid-\d+", "postid-0", meta["bodyClass"]), html=html, referencePath=ref)
    # listing card (events archive + /open-event/ on main)
    lists = {}
    for lp, did in ((f"{prefix}/events/", None), (f"{prefix}/open-event/", None)):
        if lp not in pages:
            continue
        ls = soup_of(pages[lp])
        card = ls.select_one(".events-grid .event-card")
        if card:
            w = card.find_parent(attrs={"data-widget_type": True})
            lists[lp] = w["data-id"]
            if "card" not in tpl:
                c = BeautifulSoup(str(card), "html.parser")
                im = c.select_one(".event-image img")
                if im:
                    im.replace_with("{{IMG}}")
                a = c.select_one(".event-title a"); a["href"] = "{{URL}}"; a.string = "{{TITLE}}"
                c.select_one(".event-location p").string = "{{LOCATION}}"
                c.select_one(".event-time p").string = "{{TIME}}"
                c.select_one(".event-date p").string = "{{DATE}}"
                for l in c.select("a.event-link"):
                    l["href"] = "{{URL}}"
                tpl["card"] = str(c)
    tpl["lists"] = lists
    json.dump(tpl, open(os.path.join(OUT, f"events-template-{site}.json"), "w"), ensure_ascii=False)
    report[f"events-{site}"] = {"n": len(docs), "ref": ref, "lists": lists, "markers": sorted(set(re.findall(r"\{\{[A-Z]+\}\}", html)))}

# ------------------------------------------------------------------ projects
PR = {"titleA": "ea8b456", "titleH1": "3b77106", "tour": "b8c3446", "top": "ce1fb7e", "cnt": ["39fb976", "b056603"], "slider": "b2f6e89",
      "location": "98cd508", "area": "eb56a7e", "bedrooms": "8b58e6d", "year": "27e7683", "style": "94266c2", "bathrooms": "337637a",
      "description": "86b0435", "highlights": "e36d7ab", "tour3d": "08f5ffc", "video": "0f8b416", "gallery": "8cf8557", "related": "45c9319"}


def gal_items(s, i):
    el = by_id(s, i)
    return [{"url": a.get("href", ""), "alt": a.get("data-elementor-lightbox-title", "")} for a in el.select("a.e-gallery-item")] if el else []


for site, (fn, prefix) in SITES.items():
    pages = json.load(open(os.path.join(REPO, "content", "wp", fn)))
    prs = {p: m for p, m in pages.items() if re.match(rf"^{prefix}/project/[^/]+/$", p)}
    if not prs:
        continue
    docs = []
    for path, meta in sorted(prs.items()):
        s = soup_of(meta)
        sl = by_id(s, PR["slider"])
        feat = [{"url": norm(i.get("src")), "alt": i.get("alt", "")} for i in sl.select(".project-slider-main img")] if sl else []
        v = by_id(s, PR["video"])
        vs = json.loads(v.get("data-settings", "{}")) if v else {}
        t3 = by_id(s, PR["tour3d"])
        t3a = t3.find("a", href=True) if t3 else None
        num = lambda k: (re.findall(r"[\d.]+", txt(by_id(s, PR[k]))) or [None])[0]
        card_wrap = None
        docs.append({
            "title": txt(by_id(s, PR["titleH1"])),
            "slug": path[len(prefix):].strip("/").split("/", 1)[1],
            "location": txt(by_id(s, PR["location"])),
            "area": txt(by_id(s, PR["area"])),
            "bedrooms": num("bedrooms"),
            "bathrooms": num("bathrooms"),
            "yearBuilt": txt(by_id(s, PR["year"])),
            "style": txt(by_id(s, PR["style"])),
            "descriptionHtml": inner(by_id(s, PR["description"])),
            "highlightsHtml": inner(by_id(s, PR["highlights"])),
            "featuredPhotos": feat,
            "gallery": gal_items(s, PR["gallery"]),
            "videoUrl": vs.get("youtube_url") or vs.get("vimeo_url") or "",
            "videoCover": (vs.get("image_overlay") or {}).get("url", ""),
            "tour3dUrl": t3a["href"] if t3a else "",
            "seo": seo_of(meta),
            "wpPath": path,
        })
    json.dump(docs, open(os.path.join(OUT, f"import-projects-{site}.json"), "w"), ensure_ascii=False)

    ref = next(p for p in sorted(prs) if all(by_id(soup_of(prs[p]), i) for i in (PR["video"], PR["highlights"], PR["bedrooms"], PR["area"])))
    meta = prs[ref]
    s = soup_of(meta)
    tpl = meta_common(meta)
    # prototypes for repeated markup
    top = by_id(s, PR["top"]); gi = top.select_one("a.e-gallery-item")
    tpl["galleryItem"] = str(gi)
    sl = by_id(s, PR["slider"])
    tpl["slide"] = str(sl.select_one(".project-slider-main .slide"))
    tpl["thumb"] = str(sl.select_one(".thumb"))
    for c in sl.select(".project-slider-main"):
        c.clear(); c.append("{{SLIDES}}")
    thumbs_parent = sl.select_one(".thumb").parent
    thumbs_parent.clear(); thumbs_parent.append("{{THUMBS}}")
    for k in ("top", "gallery"):
        cont = by_id(s, PR[k]).select_one(".elementor-gallery__container")
        cont.clear(); cont.append("{{GAL_%s}}" % k.upper())
    for i in PR["cnt"]:
        if by_id(s, i):
            a = by_id(s, i).find("a"); a.string = "VIEW ALL {{COUNT}} PHOTOS"
    a = by_id(s, PR["titleA"]).find("a"); a["href"] = "{{URL}}"; a.string = "{{TITLE}}"
    by_id(s, PR["titleH1"]).find(re.compile("^h[1-6]$")).string = "{{TITLE}}"
    by_id(s, PR["tour"]).find(re.compile("^h[1-6]$")).string = "{{TITLE}} Tour"
    for k in ("location", "area", "bedrooms", "year", "style", "bathrooms", "description", "highlights"):
        el = by_id(s, PR[k]); el.clear(); el.append("{{%s}}" % k.upper())
    t3 = by_id(s, PR["tour3d"]); t3["class"] = [c for c in t3.get("class", []) if c != "hide-link"] + ["{{TOUR3D_CLASS}}"]
    a = t3.find("a"); a["href"] = "{{TOUR3D_URL}}"
    v = by_id(s, PR["video"]); v["data-settings"] = "{{VIDEO_SETTINGS}}"
    ov = v.select_one(".elementor-custom-embed-image-overlay")
    if ov:
        ov["style"] = "background-image: url({{VIDEO_COVER}});"
    v.insert_before("{{VIDEO_OPEN}}"); v.insert_after("{{VIDEO_CLOSE}}")
    rel = by_id(s, PR["related"]).select_one(".related-projects-wrapper")
    proto = rel.select_one(".project-item")
    rel.clear(); rel.append("{{RELATED}}")
    c = BeautifulSoup(str(proto), "html.parser")
    for a in c.find_all("a", href=True):
        a["href"] = "{{URL}}"
    imgs = c.select(".project-image img")
    if imgs:
        imgs[0].replace_with("{{IMG}}")
        for x in imgs[1:]:
            x.replace_with("{{IMG2}}")
    t = c.select_one(".project-title"); t.string = "{{TITLE}}"
    lp = c.select_one(".project-location p")
    if lp:
        lp.string = "{{LOCATION}}"
    for sel, mk in ((".project-area p", "{{AREA}}"), (".bedroom p", "{{BEDROOMS}} Bedroom"), (".bathroom p", "{{BATHROOMS}} Bathroom")):
        if c.select_one(sel):
            c.select_one(sel).string = mk
    tpl["projectItem"] = str(c)
    tpl["projectItemMeta"] = str(c.select_one(".project-meta")) if c.select_one(".project-meta") else ""
    html = re.sub(r"\bpostid-\d+\b", "postid-0", str(s))
    tpl.update(bodyClass=re.sub(r"postid-\d+", "postid-0", meta["bodyClass"]), html=html, referencePath=ref)
    json.dump(tpl, open(os.path.join(OUT, f"projects-template-{site}.json"), "w"), ensure_ascii=False)
    report[f"projects-{site}"] = {"n": len(docs), "ref": ref, "markers": sorted(set(re.findall(r"\{\{[A-Z_0-9]+\}\}", html)))}

print(json.dumps(report, indent=1))
