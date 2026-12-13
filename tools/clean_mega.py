"""Rebuild the desktop mega-menu panels (header parts of every site) as one clean, uniform layout.

Each panel keeps its Elementor wrapper (.mega-menu, so hover open/close keeps working) but its
content becomes: one feature card on the left + a 2-column list of link rows with a thumbnail.
Run after build_wp.py.  usage: clean_mega.py REPO
"""
import html, json, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
ARROW = '<svg class="imk-mega__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
e = lambda s: html.escape(s or "", quote=True)
txt = lambda el: re.sub(r"\s+", " ", el.get_text(" ", strip=True)).replace("​", "").strip() if el else ""


def href_of(it):
    a = it if it.name == "a" else (it.find("a", href=True) or it.find_parent("a"))
    return a.get("href", "#") if a else "#"


def rebuild(mega):
    items = mega.select(".menu-item")
    hero = next((i for i in items if i.select_one(".elementor-button")), None)
    cards = [i for i in items if i is not hero]
    out = ['<div class="imk-mega">']
    hero_out = []
    if hero:
        img = hero.find("img")
        texts = [txt(t) for t in hero.select(".elementor-widget-text-editor")]
        title = txt(hero.find(re.compile("^h[1-6]$")))
        btn = hero.select_one(".elementor-button")
        eyebrow = texts[0] if len(texts) > 1 else ""
        body = texts[-1] if texts else ""
        plain = " imk-mega__hero--plain" if not img else ""
        hero_out.append(f'<a class="imk-mega__hero{plain}" href="{e(btn.get("href") or href_of(hero))}">')
        if img:
            hero_out.append(f'<img class="imk-mega__hero-img" src="{e(img.get("src"))}" alt="{e(img.get("alt"))}" loading="lazy" decoding="async">')
        hero_out.append('<span class="imk-mega__hero-body">')
        if eyebrow:
            hero_out.append(f'<span class="imk-mega__eyebrow">{e(eyebrow)}</span>')
        hero_out.append(f'<span class="imk-mega__hero-title">{e(title)}</span>')
        if body:
            hero_out.append(f'<span class="imk-mega__hero-text">{e(body)}</span>')
        hero_out.append(f'<span class="imk-mega__btn">{e(txt(btn))}</span></span></a>')
    cta_in_grid = bool(hero_out) and hero is not None and not hero.find("img") and len(cards) > 4
    if hero_out and not cta_in_grid:
        out += hero_out
    n = len(cards) + (1 if cta_in_grid else 0)
    cols = n if n <= 4 else -(-n // 2)          # 1 row up to 4 links, otherwise 2 rows
    if cta_in_grid:
        out[0] = '<div class="imk-mega imk-mega--full">'
    out.append(f'<div class="imk-mega__list imk-mega__list--cards{" imk-mega__list--two-rows" if n > 4 else ""}" style="--n:{max(1, cols)}">')
    for c in cards:
        img = c.find("img")
        texts = [t for t in (txt(x) for x in c.select(".elementor-widget-text-editor")) if t and t.lower() != "new"]
        badge = any(txt(x).lower() == "new" for x in c.select(".elementor-widget-text-editor"))
        out.append(f'<a class="imk-mega__item" href="{e(href_of(c))}">')
        out.append(f'<img class="imk-mega__thumb" src="{e(img.get("src"))}" alt="" loading="lazy" decoding="async">' if img else '<span class="imk-mega__thumb"></span>')
        out.append('<span class="imk-mega__item-body">')
        title = re.sub(r"\s+Units$", "", re.sub(r"\s*/\s*Open Houses?$", "", txt(c.find(re.compile("^h[1-6]$")))))  # "Events / Open Houses" -> "Events"
        out.append(f'<span class="imk-mega__item-title">{e(title)}{" <em>New</em>" if badge else ""}{ARROW}</span>')
        if texts:
            out.append(f'<span class="imk-mega__item-text">{e(texts[0])}</span>')
        out.append("</span></a>")
    if cta_in_grid:
        out += hero_out
    out.append("</div></div>")
    mega.clear()
    mega.append(BeautifulSoup("".join(out), "html.parser"))
    mega["class"] = mega.get("class", []) + ["imk-mega-wrap"]


# owner's fixes for single menu entries: title and/or picture, matched by the link's path
ITEM_OVERRIDES = {
    "/detached-adu/": {"title": "Attached ADUs", "img": "https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/06/09085607/Triff-Ct-optimized-1.webp"},
}


def apply_overrides(s):
    n = 0
    for a in s.select("a.imk-mega__item"):
        path = re.sub(r"^https?://[^/]+", "", a.get("href", ""))
        path = re.sub(r"^/reno(?=/)", "", path)
        ov = ITEM_OVERRIDES.get(path)
        if not ov:
            continue
        t = a.select_one(".imk-mega__item-title")
        if t and ov.get("title"):
            for node in list(t.contents):
                if isinstance(node, str):
                    node.extract()
            t.insert(0, ov["title"])
        th = a.select_one(".imk-mega__thumb")
        if th is not None and ov.get("img"):
            if th.name == "img":
                th["src"] = ov["img"]
            else:
                th.replace_with(BeautifulSoup(f'<img class="imk-mega__thumb" src="{e(ov["img"])}" alt="" loading="lazy" decoding="async">', "html.parser"))
        n += 1
    return n


done = 0
for fn in os.listdir(os.path.join(REPO, "content", "wp")):
    if not (fn.startswith("shell") and fn.endswith(".json")):
        continue
    fp = os.path.join(REPO, "content", "wp", fn)
    shell = json.load(open(fp))
    for key, part in shell["parts"].items():
        if "mega-menu" not in part:
            continue
        s = BeautifulSoup(part, "html.parser")
        if "imk-mega" not in part:
            for m in s.select(".mega-menu"):
                rebuild(m)
                done += 1
        apply_overrides(s)
        shell["parts"][key] = str(s)
    json.dump(shell, open(fp, "w"), ensure_ascii=False)
print(json.dumps({"panels": done}))
