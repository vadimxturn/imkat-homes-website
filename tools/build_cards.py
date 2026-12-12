"""Build public/wp[/reno]/cards.json: every model card and project card, in site order, for "Load more" buttons.

Models come from the captured model AJAX responses (with the bedroom tabs each one belongs to).
Projects come from the cards already on captured pages, ordered like the projects archive (CMS import order).
Usage: python3 tools/build_cards.py <repo>
"""
import json, os, re, sys
from urllib.parse import urlparse
from bs4 import BeautifulSoup

REPO = sys.argv[1]


def rel(href):
    u = urlparse(href)
    return u.path if u.netloc else href


def clean(card):
    for a in card.find_all(href=True):
        a["href"] = rel(a["href"])
    for img in card.find_all("img"):
        if img.get("data-src"):
            img["src"] = img["data-src"]
        if img.get("data-srcset"):
            img["srcset"] = img["data-srcset"]
        img["loading"] = "lazy"
        for k in ("srcset", "sizes", "data-srcset", "data-src", "decoding"):
            img.attrs.pop(k, None)
    return str(card)


for site, sfx, sub in (("main", "", ""), ("reno", "-reno", "reno/")):
    ajax = json.load(open(os.path.join(REPO, "public", "wp", sub, "ajax.json")))
    models, beds, order = {}, {}, []
    keys = sorted([k for k in ajax if k.startswith("load_models|")], key=lambda k: (k.split("|")[1] != "", -int(re.sub(r"\D", "", k.split("|")[-1]) or 0)))
    for k in keys:
        bed = k.split("|")[1]
        for c in BeautifulSoup(ajax[k], "html.parser").select(".model-card"):
            a = c.find("a", href=True)
            if not a:
                continue
            h = rel(a["href"])
            if h not in models:
                models[h] = clean(c)
                order.append(h)
            beds.setdefault(h, set()).add(bed)
    model_list = [{"href": h, "beds": sorted(b for b in beds[h] if b), "html": models[h]} for h in order]

    pages = json.load(open(os.path.join(REPO, "content", "wp", f"pages{sfx}.json")))
    cards = {}
    for p, m in pages.items():
        fp = os.path.join(REPO, "content", "wp", "html", m["id"] + ".html")
        raw = open(fp).read()
        if "project-item" not in raw:
            continue
        for c in BeautifulSoup(raw, "html.parser").select(".project-item"):
            a = c.find("a", href=True)
            if a and rel(a["href"]) not in cards:
                c.attrs.pop("style", None)
                for k in ("id", "role", "tabindex", "aria-describedby", "aria-hidden", "data-slick-index"):
                    c.attrs.pop(k, None)
                c["class"] = [x for x in c.get("class", []) if not x.startswith("slick")]
                cards[rel(a["href"])] = clean(c)
    imp = os.path.join(REPO, "content", "cms", f"import-projects-{site}.json")
    data = json.load(open(imp)) if os.path.exists(imp) else []
    rank = {d.get("slug"): (d.get("order", 10**5), i) for i, d in enumerate(data)}
    proj = sorted(cards.items(), key=lambda kv: rank.get(kv[0].rstrip("/").split("/")[-1], (10**6, 0)))
    proj_list = [{"href": h, "html": html} for h, html in proj]

    out = os.path.join(REPO, "public", "wp", sub, "cards.json")
    json.dump({"models": model_list, "projects": proj_list}, open(out, "w"), ensure_ascii=False)
    print(site, "cards:", len(model_list), "models,", len(proj_list), "projects")
