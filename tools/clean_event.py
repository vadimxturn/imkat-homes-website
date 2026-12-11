"""Redesign single event pages (both sites) into a clean, conversion-first layout.

Replaces the hero photo section (8c3740f) and the main event section (0fe0aa2) with one .imk-ev section:
photo + title + facts on the left, a sticky RSVP card on the right (form first on phones), then
what-you'll-learn, host and map. Keeps the data-ids build_cms_collections.py reads and fills
(hero, title, intro, location/start/end/date pairs, map), so the CMS event template follows this design.
Usage: python3 tools/clean_event.py <repo>
"""
import json, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
SITES = [("pages.json", ""), ("pages-reno.json", "")]

SVG = {
    "cal": '<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "pin": '<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    "check": '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
}


def ico(name, size=18):
    return (f'<svg class="imk-ev__ico" viewBox="0 0 24 24" width="{size}" height="{size}" fill="none" stroke="currentColor" '
            f'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{SVG[name]}</svg>')


def txt(n):
    return re.sub(r"\s+", " ", n.get_text(" ", strip=True)).strip() if n else ""


def by(s, i):
    return s.find(attrs={"data-id": i})


def fact(did, text_, cls=""):
    return f'<span data-id="{did}" class="imk-ev__v{cls}"><span class="elementor-icon-box-title">{text_}</span></span>'


def build(s):
    hero_w = by(s, "2b6ca6f")
    hero = hero_w.find("img") if hero_w else None
    if hero is not None:
        for a in ("srcset", "sizes", "width", "height", "loading", "decoding"):
            hero.attrs.pop(a, None)
        hero["class"] = ["imk-ev__img"]
        hero["fetchpriority"] = "high"
    title = txt(by(s, "98dcb45"))
    intro_w = by(s, "62789c8")
    intro = intro_w.decode_contents().strip() if intro_w else ""
    loc = txt(by(s, "b537550"))
    start = txt(by(s, "50cb236"))
    end = re.sub(r"^[-–\s]+", "", txt(by(s, "78f88ec")))
    date = txt(by(s, "fb2ed63"))
    map_w = by(s, "249c4e3")
    ifr = map_w.find("iframe") if map_w else None
    form = by(s, "afaa331").find("form")
    hidden = "".join(str(i) for i in form.find_all("input", type="hidden"))
    form_name = form.get("name", "Reserve Your Spot")

    learn = ""
    lw = by(s, "b9c851e")
    if lw:
        items = [txt(li) for li in lw.find_all("li") if txt(li)]
        if items:
            learn = ('<div class="imk-ev__block"><h2 class="imk-ev__h2">What you’ll learn</h2><ul class="imk-ev__learn">'
                     + "".join(f"<li>{ico('check', 16)}<span>{i}</span></li>" for i in items) + "</ul></div>")
    host = ""
    if by(s, "8272efc"):
        himg = by(s, "0c5a360").find("img") if by(s, "0c5a360") else None
        src = himg.get("src", "") if himg else ""
        host = (f'<div class="imk-ev__block"><h2 class="imk-ev__h2">Meet your host</h2><div class="imk-ev__host">'
                + (f'<img src="{src}" alt="{txt(by(s, "aceac61"))}" loading="lazy">' if src else "")
                + f'<div><strong>{txt(by(s, "aceac61"))}</strong><span>{txt(by(s, "12be344"))}</span>'
                + f'<p>{txt(by(s, "8272efc"))}</p></div></div></div>')
    mapb = ""
    if ifr is not None:
        mapb = (f'<div class="imk-ev__block"><h2 class="imk-ev__h2">Where it is</h2><div class="imk-ev__map">'
                f'<div data-id="249c4e3"><div class="elementor-custom-embed">{ifr}</div></div></div></div>')

    time_main = fact("50cb236", start) + '<span class="imk-ev__dash">–</span>' + fact("78f88ec", end)
    time_side = fact("61d7e85", start) + '<span class="imk-ev__dash">–</span>' + fact("697414f", end)

    return f"""<section class="imk-ev">
<div class="imk-ev__inner">
<div class="imk-ev__top">
<div class="imk-ev__media" data-id="2b6ca6f">{hero or ''}</div>
<p class="imk-ev__eyebrow"><span></span>Free event · Limited spots</p>
<div data-id="98dcb45"><h1 class="imk-ev__title">{title}</h1></div>
<ul class="imk-ev__facts">
<li>{ico('cal')}{fact('fb2ed63', date)}</li>
<li>{ico('clock')}{time_main}</li>
<li>{ico('pin')}{fact('b537550', loc)}</li>
</ul>
</div>
<aside class="imk-ev__aside">
<div class="imk-ev__card" id="rsvp">
<h2 class="imk-ev__card-title">Reserve your spot</h2>
<p class="imk-ev__card-text">Free to attend. Spots are limited, so save yours in under a minute.</p>
<ul class="imk-ev__mini">
<li>{ico('cal', 16)}{fact('903bd76', date)}</li>
<li>{ico('clock', 16)}{time_side}</li>
<li>{ico('pin', 16)}{fact('0933c43', loc)}</li>
</ul>
<form class="elementor-form imk-ev__form" method="post" name="{form_name}" aria-label="{form_name}">
{hidden}
<div class="imk-ev__fields">
<div class="imk-ev__field"><label for="imk-ev-name">First name <i>*</i></label><input id="imk-ev-name" type="text" name="form_fields[name]" placeholder="John" autocomplete="given-name" required></div>
<div class="imk-ev__field"><label for="imk-ev-last">Last name</label><input id="imk-ev-last" type="text" name="form_fields[last]" placeholder="Doe" autocomplete="family-name"></div>
<div class="imk-ev__field imk-ev__field--full"><label for="imk-ev-email">Email <i>*</i></label><input id="imk-ev-email" type="email" name="form_fields[email]" placeholder="you@email.com" autocomplete="email" required></div>
<div class="imk-ev__field imk-ev__field--full"><label for="imk-ev-phone">Phone <i>*</i></label><input id="imk-ev-phone" type="tel" name="form_fields[phone]" placeholder="(916) 555-7890" autocomplete="tel" required></div>
</div>
<button type="submit" class="imk-ev__submit">Reserve my spot</button>
<p class="imk-ev__fine">Free · No obligation · We’ll confirm your spot</p>
</form>
</div>
</aside>
<div class="imk-ev__rest">
<div class="imk-ev__block"><h2 class="imk-ev__h2">About this event</h2><div class="imk-ev__intro" data-id="62789c8">{intro}</div></div>
{learn}{host}{mapb}
</div>
</div>
<a class="imk-ev__bar" href="#rsvp"><span>Reserve your spot</span><b>Free</b></a>
</section>"""


n = 0
for fn, _ in SITES:
    pages = json.load(open(os.path.join(REPO, "content", "wp", fn)))
    for path, m in pages.items():
        if "single-event" not in m["bodyClass"]:
            continue
        fp = os.path.join(REPO, "content", "wp", "html", m["id"] + ".html")
        s = BeautifulSoup(open(fp).read(), "html.parser")
        main = by(s, "0fe0aa2")
        if main is None or by(s, "afaa331") is None:
            continue
        new = BeautifulSoup(build(s), "html.parser")
        main.replace_with(new)
        top = by(s, "8c3740f")
        if top is not None:
            top.decompose()
        open(fp, "w").write(str(s))
        n += 1
print("events:", n)
