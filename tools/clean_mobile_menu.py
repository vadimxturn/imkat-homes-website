"""Rebuild the menu popup (Elementor popup 128, every site) as a clean full-screen menu.

Keeps the popup id (the header "Menu" button still opens it) and the same links.
Run after build_wp.py.  usage: clean_mobile_menu.py REPO
"""
import html, json, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
e = lambda s: html.escape(s or "", quote=True)
T = lambda el: re.sub(r"\s+", " ", el.get_text(" ", strip=True)).replace("​", "").strip() if el else ""
CLOSE = "#elementor-action%3Aaction%3Dpopup%3Aclose%26settings%3DeyJkb19ub3Rfc2hvd19hZ2FpbiI6IiJ9"
ESTIMATE = "#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D"
CHEV = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 7.5 5 5 5-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
X = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
PHONE = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M6.6 2.5h-3a1 1 0 0 0-1 1.1A14.9 14.9 0 0 0 16.4 17.4a1 1 0 0 0 1.1-1v-3l-3.6-1.4-1.8 1.8a11 11 0 0 1-5-5l1.8-1.8L6.6 2.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>'


def link_of(row):
    a = row if row.name == "a" and row.get("href") else row.find("a", href=True)
    return a.get("href") if a else None


def build(popup_html, logo, links_fallback):
    s = BeautifulSoup(popup_html, "html.parser")
    root = s.select_one('[data-elementor-type="popup"] > .e-con') or s.select_one(".e-con")
    promo, items, phone = None, [], None
    lw = root.select_one(".elementor-widget-image")
    logo_html = (str(lw.find("svg")) if lw and lw.find("svg") else (f'<img src="{e(lw.find("img").get("src"))}" alt="IMKAT Homes">' if lw and lw.find("img") else f'<img src="{e(logo)}" alt="IMKAT Homes">'))
    for row in root.find_all(recursive=False):
        text = T(row)
        if "Give Away" in text or row.get("data-id") == "6810aa52":
            a = row.find("a", href=True)
            promo = (T(row.select_one(".elementor-widget-text-editor")), a.get("href") if a else None)
            continue
        if text == "Close" or text.startswith("Close"):
            continue
        tel = row.find("a", href=re.compile(r"^tel:"))
        if tel:
            phone = tel["href"][4:]
            continue
        acc = row.select_one(".e-n-accordion")
        if acc:
            title = T(row.select_one(".e-n-accordion-item-title-text"))
            subs = [(a.get("href"), T(a.select_one(".elementor-icon-box-title")) or T(a)) for a in row.select("[role=region] a[href]")]
            items.append({"title": title, "subs": subs})
        elif text:
            h = link_of(row) or links_fallback.get(text, "#")
            if h.startswith("/") and not h.endswith("/") and "." not in h.split("/")[-1]:
                h += "/"
            items.append({"title": text, "href": h})
    out = ['<div class="imk-menu" data-elementor-type="popup" data-elementor-id="128">']
    out.append('<div class="imk-menu__top">')
    out.append(f'<a class="imk-menu__logo" href="{e(links_fallback.get("Home", "/"))}">{logo_html}</a>')
    out.append(f'<a class="imk-menu__close dialog-close-button" href="{CLOSE}" aria-label="Close menu">{X}</a></div>')
    out.append('<nav class="imk-menu__nav" aria-label="Main menu">')
    for it in items:
        if "subs" in it:
            out.append(f'<details class="imk-menu__group"><summary class="imk-menu__link">{e(it["title"])}<span class="imk-menu__chev">{CHEV}</span></summary><div class="imk-menu__subs">')
            for href, t in it["subs"]:
                out.append(f'<a class="imk-menu__sub" href="{e(href)}">{e(t)}</a>')
            out.append("</div></details>")
        else:
            out.append(f'<a class="imk-menu__link" href="{e(it["href"])}">{e(it["title"])}</a>')
    out.append("</nav>")
    out.append('<div class="imk-menu__foot">')
    if promo and promo[0]:
        out.append(f'<a class="imk-menu__promo" href="{e(promo[1] or "#")}">{e(promo[0])} <span>Learn more →</span></a>')
    out.append('<div class="imk-menu__ctas">')
    out.append(f'<a class="imk-menu__cta imk-menu__cta--dark" href="{ESTIMATE}">Get an Estimate</a>')
    if phone:
        out.append(f'<a class="imk-menu__cta" href="tel:{e(phone)}">{PHONE}<span>{e(phone)}</span></a>')
    out.append("</div></div></div>")
    return "".join(out)


for fn in sorted(os.listdir(os.path.join(REPO, "content", "wp"))):
    if not (fn.startswith("shell") and fn.endswith(".json")):
        continue
    fp = os.path.join(REPO, "content", "wp", fn)
    shell = json.load(open(fp))
    key = next((k for k in shell["popups"] if k.split(":")[-1] == "128"), None)
    if not key or "imk-menu" in shell["popups"][key]:
        continue
    prefix = "/" + key.split(":")[0] if ":" in key else ""
    # logo + top-level links from the site's header
    hdr = BeautifulSoup(shell["parts"].get(f"{key.split(':')[0]}:h959" if ":" in key else "h959", ""), "html.parser")
    logo_img = hdr.select_one("img")
    logo = logo_img.get("src") if logo_img else ""
    fallback = {"Home": prefix + "/", "Our Projects": prefix + "/adu-projects/", "Areas We Serve": prefix + "/cities/", "Contact": prefix + "/contact-us/"}
    for a in hdr.select(".custom-nav a[href]"):
        t = T(a)
        if t and t not in fallback.values():
            h = a["href"]
            fallback.setdefault(t, h if h.endswith("/") or "#" in h or "." in h.split("/")[-1] else h + "/")
    shell["popups"][key] = build(shell["popups"][key], logo, fallback)
    json.dump(shell, open(fp, "w"), ensure_ascii=False)
    print(fn, key, "rebuilt")
