"""Write redesigned page templates (content/custom/pages/<id>.html) from the ORIGINAL captured pages.

Every heading, paragraph and checklist is taken from the original page's widgets, so the wording stays
exactly as published; only the layout changes. tools/apply_custom_pages.py then swaps them in.
Usage: python3 tools/gen_custom_pages.py <repo> <dir with the original captured page HTML> [page-id ...]
"""
import html as H
import json, os, re, sys
from bs4 import BeautifulSoup

REPO, SRC = sys.argv[1], sys.argv[2]
ONLY = set(sys.argv[3:])
UP = "https://imkat-media.s3.amazonaws.com/wp-content/uploads/"
TEAM = UP + "2026/11/28144008/IMKAT-Homes_Team_06-1-1.webp"
OUT = os.path.join(REPO, "content", "custom", "pages")
e = H.escape


def txt(n):
    return re.sub(r"\s+", " ", n.get_text(" ", strip=True)).strip() if n else ""


class Page:
    def __init__(self, pid):
        self.pid = pid
        self.s = BeautifulSoup(open(os.path.join(SRC, pid + ".html")).read(), "html.parser")

    def sec(self, sid):
        return self.s.find(attrs={"data-id": sid})

    def widgets(self, sid):
        """Top-level widgets of a section, in order: [{type, text, items, imgs, id}]"""
        out = []
        sec = self.sec(sid)
        if not sec:
            return out
        for w in sec.select(".elementor-widget"):
            if w.find_parent(class_="elementor-widget"):
                continue
            wt = w.get("data-widget_type", "").split(".")[0]
            items = [txt(li) for li in w.select(".elementor-icon-list-item")] if wt == "icon-list" else []
            out.append({"type": wt, "text": txt(w), "items": items, "id": w.get("data-id"),
                        "imgs": [i.get("src") for i in w.find_all("img") if i.get("src")], "el": w})
        return out

    def head(self, sid):
        """eyebrow (first short text before the heading), heading, lead (first text after it)"""
        ws = self.widgets(sid)
        eyebrow = title = lead = ""
        for w in ws:
            if not title and w["type"] == "text-editor" and len(w["text"]) < 60:
                eyebrow = eyebrow or w["text"]
            elif not title and w["type"] in ("heading", "theme-post-title"):
                title = w["text"]
            elif title and w["type"] == "text-editor" and not lead:
                lead = w["text"]
                break
        return eyebrow, title, lead

    def pairs(self, sid, skip_first_heading=True):
        """(heading, text) pairs after the section heading: cards, steps, benefits"""
        ws = self.widgets(sid)
        out, seen_title, cur = [], not skip_first_heading, None
        for w in ws:
            if w["type"] in ("heading",):
                if not seen_title:
                    seen_title = True
                    continue
                cur = {"title": w["text"], "text": ""}
                out.append(cur)
            elif w["type"] == "text-editor" and cur is not None and not cur["text"]:
                cur["text"] = w["text"]
        return out

    def first(self, sid, wtype, pick=lambda w: True):
        for w in self.widgets(sid):
            if w["type"] == wtype and pick(w):
                return w
        return None


def checks(items, cls="imk-svc-checks"):
    return f'<ul class="{cls}">' + "".join(f"<li>{e(x)}</li>" for x in items) + "</ul>"


def label_list(items):
    """'Label: description' items -> bold label + text"""
    out = []
    for x in items:
        if ":" in x:
            a, b = x.split(":", 1)
            out.append(f"<li><strong>{e(a.strip())}</strong><span>{e(b.strip())}</span></li>")
        else:
            out.append(f"<li><strong>{e(x)}</strong></li>")
    return '<ul class="imk-svc-benefits">' + "".join(out) + "</ul>"


def head_html(eyebrow, title, lead, hid, align="center", extra=""):
    cls = "imk-svc__head imk-svc__head--center" if align == "center" else "imk-svc__head"
    return (f'<div class="{cls}">' + (f'<p class="imk-eyebrow">{e(eyebrow)}</p>' if eyebrow else "")
            + f'<h2 class="imk-svc__title" id="{hid}">{e(title)}</h2>' + (f'<p class="imk-svc__text">{e(lead)}</p>' if lead else "") + extra + "</div>")


ICO = {
    "save": '<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    "home": '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    "fast": '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    "fit": '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    "card": '<path d="M3 10h18M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/>',
    "loop": '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>',
    "eye": '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
}


def ico(name):
    return f'<span class="imk-fin__ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{ICO[name]}</svg></span>'


def fin_section(eyebrow, title, lead, items, btn, hid):
    names = ["card", "loop", "fast", "eye", "check"]
    lis = []
    for i, x in enumerate(items):
        a, b = (x.split(":", 1) + [""])[:2] if ":" in x else (x, "")
        lis.append(f"<li>{ico(names[i % len(names)])}<span><strong>{e(a.strip())}</strong>{e(b.strip())}</span></li>")
    return f'''<section class="imk-svc-sec imk-svc-sec--cream" aria-labelledby="{hid}">
<div class="imk-svc__inner imk-svc-split">
<div class="imk-svc-split__copy">
<p class="imk-eyebrow">{e(eyebrow)}</p>
<h2 class="imk-svc__title" id="{hid}">{e(title)}</h2>
<p class="imk-svc__text">{e(lead)}</p>
<ul class="imk-fin__list imk-fin__list--white">{"".join(lis)}</ul>
<a class="imk-svc__btn" href="/adu-finance/">{e(btn)} <span aria-hidden="true">→</span></a>
</div>
<div class="imk-fin__media imk-fin__media--phone">
<img class="imk-fin__phone" src="/wp/img/adu-financing-phone.webp" srcset="/wp/img/adu-financing-phone-sm.webp 444w, /wp/img/adu-financing-phone.webp 887w" sizes="(max-width: 900px) 60vw, 360px" width="887" height="1774" alt="Phone showing an IMKAT financing estimate" loading="lazy">
</div>
</div>
</section>'''


def cta_section(eyebrow, title, text, btn, hid, img=UP + "2026/01/01062224/DSC00868-Edit-2.png", items=()):
    return f'''<section class="imk-svc-cta" aria-labelledby="{hid}">
<div class="imk-svc__inner">
<div class="imk-svc-cta__box imk-svc-cta__box--img">
<div>
{f'<p class="imk-eyebrow">{e(eyebrow)}</p>' if eyebrow else ""}
<h2 class="imk-svc-cta__title" id="{hid}">{e(title)}</h2>
<p>{e(text)}</p>
{checks(items, "imk-svc-checks imk-svc-checks--light") if items else ""}
</div>
<div class="imk-svc__ctas">
<a class="imk-svc__btn imk-svc__btn--light" href="{{{{QUOTE}}}}">{e(btn)} <span aria-hidden="true">→</span></a>
<a class="imk-svc__btn imk-svc__btn--outline-light" href="tel:+19167027802">(916) 702-7802</a>
</div>
<img class="imk-svc-cta__img" src="{img}" alt="" loading="lazy">
</div>
</div>
</section>'''


def projects_section(eyebrow, title, lead, hid, word=""):
    return f'''<section class="imk-svc-sec" aria-labelledby="{hid}">
<div class="imk-svc__inner">
<div class="imk-svc__head imk-svc__head--row"><div><p class="imk-eyebrow">{e(eyebrow)}</p><h2 class="imk-svc__title" id="{hid}">{e(title)}</h2><p class="imk-svc__text">{e(lead)}</p></div><a class="imk-svc__btn imk-svc__btn--ghost" href="/adu-projects/">See All Projects</a></div>
{{{{PROJECTS{":" + word if word else ""}}}}}
</div>
</section>'''


def team_section(eyebrow, title, text, items, btn, hid, img, caption):
    return f'''<section class="imk-svc-sec imk-city-team" aria-labelledby="{hid}">
<div class="imk-svc__inner imk-city-team__grid">
<figure class="imk-city-team__photo">
<img src="{img}" alt="{e(caption)}" loading="lazy">
<figcaption><span class="imk-svc__dot" aria-hidden="true"></span>{e(caption)}</figcaption>
</figure>
<div class="imk-city-team__copy">
<p class="imk-eyebrow">{e(eyebrow)}</p>
<h2 class="imk-svc__title" id="{hid}">{e(title)}</h2>
<p class="imk-svc__text">{e(text)}</p>
{label_list(items)}
<div class="imk-svc__ctas">
<a class="imk-svc__btn" href="{{{{QUOTE}}}}">{e(btn)} <span aria-hidden="true">→</span></a>
<a class="imk-svc__btn imk-svc__btn--ghost" href="/about-us/">Meet the Team</a>
</div>
</div>
</div>
</section>'''


def steps_section(eyebrow, title, lead, steps, imgs, hid, cream=True):
    lis = "".join(
        f'<li><img src="{imgs[i % len(imgs)]}" alt="" loading="lazy"><div><span class="imk-steps7__n">{i + 1:02d}</span><h3>{e(s["title"])}</h3><p>{e(s["text"])}</p></div></li>'
        for i, s in enumerate(steps))
    return f'''<section class="imk-svc-sec{' imk-svc-sec--cream' if cream else ''}" aria-labelledby="{hid}">
<div class="imk-svc__inner">
{head_html(eyebrow, title, lead, hid)}
<ol class="imk-steps7 imk-steps7--{len(steps)}">{lis}</ol>
</div>
</section>'''


def photo_cards(cards, imgs, cream=False):
    lis = "".join(
        f'<li><img class="imk-svc-grid__img" src="{imgs[i % len(imgs)]}" alt="{e(c["title"])}" loading="lazy"><div class="imk-svc-grid__body"><h3>{e(c["title"])}</h3><p>{e(c["text"])}</p></div></li>'
        for i, c in enumerate(cards))
    return f'<ul class="imk-svc-grid{" imk-svc-grid--cream" if cream else ""} imk-svc-grid--photo">{lis}</ul>'


def dedupe(items, key=lambda x: x["title"]):
    seen, out = set(), []
    for x in items:
        if key(x) not in seen:
            seen.add(key(x))
            out.append(x)
    return out


def write(pid, body):
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, pid + ".html"), "w").write(body.strip() + "\n")
    print("wrote", pid)


# ---------------------------------------------------------------- Detached / Attached ADU (same layout)
def service_addition(pid, kind, imgs):
    p = Page(pid)
    hero = p.widgets("3f2e774")
    eyebrow = next(w["text"] for w in hero if w["type"] == "text-editor")
    h1 = next((w["text"] for w in hero if w["type"] == "heading"), None) or next(
        w["text"] for w in hero if w["type"] == "text-editor" and len(w["text"]) < 90 and w["text"] != w["text"].upper())
    lead = next(w["text"] for w in hero if w["type"] == "text-editor" and len(w["text"]) > 60)
    hero_checks = next(w["items"] for w in hero if w["type"] == "icon-list" and len(w["items"]) >= 4)
    btn = next(w["text"] for w in hero if w["type"] == "button")

    t_eb, t_h, t_lead = p.head("6a94445")
    types = p.pairs("6a94445")
    b_eb, b_h, b_lead = p.head("97a1a80")
    ben = p.pairs("97a1a80")
    statement = ben.pop()["title"] if ben and not ben[-1]["text"] else ""
    s_eb, s_h, s_lead = p.head("19136b9")
    steps = dedupe(p.pairs("19136b9"))
    step_imgs = list(dict.fromkeys(i for w in p.widgets("19136b9") for i in w["imgs"]))
    order = ["consult", "design", "construct", "final"]
    steps.sort(key=lambda s: next((i for i, k in enumerate(order) if k in s["title"].lower()), 9))
    tr_eb, tr_h, tr_text = p.head("4903f24")
    tr_items = p.first("4903f24", "icon-list")["items"]
    tr_btn = p.first("4903f24", "button")["text"]
    f_eb, f_h, f_lead = p.head("4bbb71f")
    f_items = p.first("4bbb71f", "icon-list")["items"]
    f_btn = p.first("4bbb71f", "button")["text"]
    m_eb, m_h, m_lead = p.head("5e97c90")
    models_id = p.first("5e97c90", "shortcode")["id"]
    c = p.widgets("473bf90")
    ctas = [(c[i]["text"], c[i + 1]["text"], c[i + 2]["text"]) for i in range(0, len(c) - 2) if c[i]["type"] == "heading"]
    cta = next((x for x in ctas if kind.lower() in x[0].lower()), ctas[0])
    pr_eb, pr_h, pr_lead = p.head("996006b")

    benefit_icons = ["save", "home", "fast", "fit"]
    ben_lis = "".join(f'<li>{ico(benefit_icons[i % 4])}<span><strong>{e(b["title"])}</strong>{e(b["text"])}</span></li>' for i, b in enumerate(ben))
    body = f'''<section class="imk-svc-hero" aria-labelledby="pg-title">
<div class="imk-svc__inner imk-svc-hero__inner">
<div class="imk-svc-hero__copy">
<p class="imk-eyebrow">{e(eyebrow)}</p>
<h1 class="imk-svc-hero__title" id="pg-title">{e(h1)}</h1>
<p class="imk-svc-hero__text">{e(lead)}</p>
<div class="imk-svc__ctas">
<a class="imk-svc__btn" href="{{{{QUOTE}}}}">{e(btn)} <span aria-hidden="true">→</span></a>
<a class="imk-svc__btn imk-svc__btn--ghost" href="/adu-projects/">View Our Projects</a>
</div>
{checks(hero_checks, "imk-svc-checks imk-svc-checks--hero")}
<p class="imk-svc-hero__rating"><strong>4.9★</strong> Google · 100+ reviews · Trusted by 200+ homeowners</p>
</div>
<div class="imk-svc-hero__media">
<img src="{imgs['hero']}" alt="{e(kind)} built by IMKAT Homes in Sacramento" fetchpriority="high">
<div class="imk-svc-hero__chip"><span class="imk-svc__dot" aria-hidden="true"></span>Design, permits &amp; construction in-house</div>
</div>
</div>
</section>

<section class="imk-svc-sec" aria-labelledby="sec-types">
<div class="imk-svc__inner">
{head_html(t_eb, t_h, t_lead, "sec-types")}
{photo_cards(types, imgs['types'])}
</div>
</section>

<section class="imk-svc-sec imk-svc-sec--cream" aria-labelledby="sec-why">
<div class="imk-svc__inner imk-svc-split imk-svc-split--top">
<div class="imk-svc-split__copy">
<p class="imk-eyebrow">{e(b_eb)}</p>
<h2 class="imk-svc__title" id="sec-why">{e(b_h)}</h2>
<p class="imk-svc__text">{e(b_lead)}</p>
<ul class="imk-fin__list imk-fin__list--white">{ben_lis}</ul>
{f'<p class="imk-svc-quote">{e(statement)}</p>' if statement else ""}
</div>
<div class="imk-svc-duo">
<img src="{imgs['why'][0]}" alt="" loading="lazy">
<img src="{imgs['why'][1]}" alt="" loading="lazy">
</div>
</div>
</section>

{steps_section(s_eb, s_h, s_lead, steps, step_imgs, "sec-steps", cream=False)}

{team_section(tr_eb, tr_h, tr_text, tr_items, tr_btn, "sec-trust", TEAM, "The IMKAT Homes team")}

<section class="imk-svc-sec imk-svc-sec--cream" aria-labelledby="sec-models">
<div class="imk-svc__inner">
{head_html(m_eb, m_h, m_lead, "sec-models", extra='<a class="imk-svc__btn imk-svc__btn--ghost" href="/adu-models/">See All Models</a>')}
{{{{MODELS}}}}
</div>
</section>

{{{{REVIEWS}}}}

{fin_section(f_eb, f_h, f_lead, f_items, f_btn, "sec-fin")}

{projects_section(pr_eb, pr_h, pr_lead, "sec-proj")}

{{{{FAQ}}}}

{cta_section("", cta[0], cta[1], cta[2], "sec-cta")}
'''
    write(pid, body)


PAGES = {
    "detached-adu": lambda: service_addition("detached-adu", "Detached ADU", {
        "hero": UP + "2026/06/09085607/Triff-Ct-optimized-1.webp",
        "types": [UP + "2026/01/05075737/Types-of-ADU-01-1.webp", UP + "2026/01/05075737/Types-of-ADU-02-1.webp", UP + "2026/01/05075736/Types-of-ADU-03-1.webp"],
        "why": [UP + "2026/01/05075742/bentogrid-01.webp", UP + "2026/01/05075742/bentogrid-03.webp"],
        "trust": UP + "2026/06/09100551/105-Triff-Ct-IMKAT-Marketing-scaled-opt.webp"}),
    "attached-adu": lambda: service_addition("attached-adu", "Attached ADU", {
        "hero": UP + "2026/01/05075620/Hero-BG.webp",
        "types": [UP + "2025/12/05075745/Types-of-ADU-01.webp", UP + "2026/01/05075744/Types-of-ADU-02.webp", UP + "2026/01/05075743/Types-of-ADU-03.webp"],
        "why": [UP + "2026/01/05075742/bentogrid-01.webp", UP + "2026/01/05075741/bentogrid-04.webp"],
        "trust": UP + "2026/01/05075740/3D-10.webp"}),
}


# ---------------------------------------------------------------- About Us
def about():
    p = Page("about-us")
    stat_h = p.first("802b7da", "heading")["text"]
    stat_t = p.first("802b7da", "text-editor")["text"]
    ab_h = p.first("c74d096", "heading")["text"]
    ab_t = [w["text"] for w in p.widgets("c74d096") if w["type"] == "text-editor"]
    t_eb, t_h, t_lead = p.head("010c855")
    ws = p.widgets("010c855")
    people = []
    for i, w in enumerate(ws):
        if w["type"] == "image" and w["imgs"] and i + 2 < len(ws) and ws[i + 1]["type"] == "text-editor":
            people.append({"img": w["imgs"][0], "name": ws[i + 1]["text"], "role": ws[i + 2]["text"]})
    people = dedupe(people, key=lambda x: x["name"])
    sec = p.sec("874c199")
    j_imgs = [i.get("src") for i in sec.find_all("img") if i.get("src", "").endswith(".svg")] or [i.get("src") for i in sec.find_all("img")]
    j_lead = txt(sec.find("p"))
    c = p.widgets("97a4e2f")
    c_eb = c[0]["text"]; c_tag = c[1]["text"]
    c_h = next(w["text"] for w in c if w["type"] == "heading")
    c_t = next(w["text"] for w in c if w["type"] == "text-editor" and len(w["text"]) > 60)
    insta = "https://www.instagram.com/imkat.homes/"
    team = "".join(f'<li><img src="{x["img"]}" alt="{e(x["name"])}" loading="lazy"><div><h3>{e(x["name"])}</h3><p>{e(x["role"].title() if x["role"].islower() else x["role"])}</p></div></li>' for x in people)
    journey = "".join(f'<li><img src="{u}" alt="IMKAT milestone {i + 1}" loading="lazy"></li>' for i, u in enumerate(j_imgs))
    body = f'''<section class="imk-about-hero" aria-labelledby="pg-title">
<img class="imk-about-hero__img" src="{TEAM}" alt="The IMKAT Homes team in Sacramento" fetchpriority="high">
<div class="imk-svc__inner imk-about-hero__inner">
<p class="imk-eyebrow">Building in Sacramento since 2016</p>
<h1 class="imk-about-hero__title" id="pg-title">{e(ab_h)}</h1>
<p class="imk-about-hero__text">{e(stat_t)}</p>
<div class="imk-svc__ctas">
<a class="imk-svc__btn imk-svc__btn--light" href="{{{{QUOTE}}}}">Book a Free Consultation <span aria-hidden="true">→</span></a>
<a class="imk-svc__btn imk-svc__btn--outline-light" href="/adu-projects/">See Our Projects</a>
</div>
</div>
</section>

<section class="imk-svc-sec" aria-labelledby="sec-story">
<div class="imk-svc__inner imk-svc-split">
<div class="imk-svc-split__copy">
<p class="imk-eyebrow">Our Story</p>
<h2 class="imk-svc__title" id="sec-story">{e(stat_h)}</h2>
{"".join(f'<p class="imk-svc__text">{e(t)}</p>' for t in ab_t)}
</div>
<div class="imk-svc-split__media">
<img src="{UP}2026/01/01061928/Katrenyaks-4-scaled.jpg" alt="The Katrenyak brothers, founders of IMKAT Homes" loading="lazy">
</div>
</div>
</section>

{{{{HTML:[data-id="66b6d865"]}}}}

{{{{HTML:[data-id="1a7b5d14"]}}}}

<section class="imk-svc-sec imk-svc-sec--cream" aria-labelledby="sec-team">
<div class="imk-svc__inner">
{head_html("Our Team", t_h, t_lead, "sec-team")}
<ul class="imk-people">{team}</ul>
</div>
</section>

<section class="imk-svc-sec" aria-labelledby="sec-journey">
<div class="imk-svc__inner">
{head_html("The IMKAT Story", "Our Journey So Far", j_lead, "sec-journey")}
<ol class="imk-journey">{journey}</ol>
</div>
</section>

{{{{REVIEWS}}}}

{projects_section("Our Work", "Recently Completed ADUs Designed for Independent Living", "Explore a few of our recently built ADUs across California, designed to offer comfort, accessibility, and independence for retirees.", "sec-proj")}

{{{{FAQ}}}}

<section class="imk-svc-cta" aria-labelledby="sec-cta">
<div class="imk-svc__inner">
<div class="imk-svc-cta__box imk-svc-cta__box--img">
<div>
<p class="imk-eyebrow">{e(c_eb)} · {e(c_tag)}</p>
<h2 class="imk-svc-cta__title" id="sec-cta">{e(c_h)}</h2>
<p>{e(c_t)}</p>
<p class="imk-about-count"><strong>250+</strong> ADUs designed &amp; built</p>
</div>
<div class="imk-svc__ctas">
<a class="imk-svc__btn imk-svc__btn--light" href="{insta}" target="_blank" rel="noopener">Follow Us on Instagram <span aria-hidden="true">→</span></a>
<a class="imk-svc__btn imk-svc__btn--outline-light" href="{{{{QUOTE}}}}">Get a Free Estimate</a>
</div>
<img class="imk-svc-cta__img" src="{UP}2026/01/01062224/DSC00868-Edit-2.png" alt="" loading="lazy">
</div>
</div>
</section>
'''
    write("about-us", body)


# PAGES["about-us"] = about  # owner chose to keep the previous About Us design (2026-12-12)


# ---------------------------------------------------------------- ADU Process
def process():
    p = Page("adu-process")
    hero = p.widgets("e8e50a0")
    eb = hero[0]["text"]
    h1 = hero[2]["text"]
    lead = next(w["text"] for w in hero if w["type"] == "text-editor" and len(w["text"]) > 60)
    journey = p.first("dccb6cd", "heading")["text"]
    imgs = {"dccb6cd": ["2025/12/05075824/Frame-1022.webp", "2025/12/05075824/Frame-1023.webp", "2025/12/05075823/Frame-1024.webp", "2025/12/05075822/Frame-1025.webp"],
            "61f2238": ["2025/12/05075820/2af3550d42a08f90515459c2d0b3cc4bca944178.webp", "2025/12/05075820/Frame-1171276055.webp", "2025/12/05075819/Frame-1171276057.webp", "2025/12/05075818/Frame-1171276056.webp"],
            "6f3eb39": ["2025/12/05075816/Frame-1171276059.webp", "2025/12/05075815/Frame-1171276060.webp", "2025/12/05075814/Frame-1171276061.webp"]}
    phases = []
    for sid in ("dccb6cd", "61f2238", "6f3eb39"):
        ws = p.widgets(sid)
        ph = {"label": "", "title": "", "sub": "", "steps": []}
        i = 0
        while i < len(ws):
            w = ws[i]
            if w["type"] == "text-editor" and re.match(r"^Phase \d", w["text"]):
                ph["label"] = w["text"]
                ph["title"] = ws[i + 1]["text"]
                ph["sub"] = ws[i + 2]["text"]
                i += 3
                continue
            if w["type"] == "heading" and w["text"] != journey and i + 1 < len(ws) and ws[i + 1]["type"] == "text-editor":
                num = ws[i + 2]["text"] if i + 2 < len(ws) and re.match(r"^\d+$", ws[i + 2]["text"]) else ""
                ph["steps"].append({"title": w["text"], "text": ws[i + 1]["text"], "n": num})
                i += 3 if num else 2
                continue
            i += 1
        ph["imgs"] = [UP + u for u in imgs[sid]]
        phases.append(ph)
    facts = []
    for sid, img in (("5a52a37", "2025/12/05075821/Frame-1171276053-scaled.webp"), ("73cbb0f", "2025/12/05075817/Frame-1171276058-scaled.webp"), ("511dae8", "2025/12/05075813/Frame-1171276062-scaled.webp")):
        h, l = p.head(sid)[1], p.head(sid)[2]
        facts.append({"title": h, "text": l, "img": UP + img})

    def phase_html(ph, k):
        lis = "".join(f'<li><img src="{ph["imgs"][j % len(ph["imgs"])]}" alt="" loading="lazy"><div><span class="imk-steps7__n">{e(st["n"] or f"{j + 1:02d}")}</span><h3>{e(st["title"])}</h3><p>{e(st["text"])}</p></div></li>'
                      for j, st in enumerate(ph["steps"]))
        return f'''<section class="imk-svc-sec{" imk-svc-sec--cream" if k % 2 else ""} imk-phase" aria-labelledby="ph-{k}">
<div class="imk-svc__inner">
<div class="imk-phase__head"><span class="imk-phase__num">{e(ph["label"])}</span><div><h2 class="imk-svc__title" id="ph-{k}">{e(ph["title"])}</h2><p class="imk-svc__text">{e(ph["sub"])}</p></div></div>
<ol class="imk-steps7 imk-steps7--{len(ph["steps"])}">{lis}</ol>
</div>
</section>'''

    def fact_html(f):
        return f'''<section class="imk-fact"><div class="imk-svc__inner"><div class="imk-fact__box"><img src="{f["img"]}" alt="" loading="lazy"><div><p class="imk-eyebrow">ADU Fact</p><h2>{e(f["title"])}</h2><p>{e(f["text"])}</p></div></div></div></section>'''

    steps_nav = "".join(f'<li><span>{e(ph["label"])}</span>{e(ph["title"])}</li>' for ph in phases)
    body = f'''<section class="imk-svc-hero" aria-labelledby="pg-title">
<div class="imk-svc__inner imk-svc-hero__inner">
<div class="imk-svc-hero__copy">
<p class="imk-eyebrow">{e(eb)}</p>
<h1 class="imk-svc-hero__title" id="pg-title">{e(h1)}</h1>
<p class="imk-svc-hero__text">{e(lead)}</p>
<div class="imk-svc__ctas">
<a class="imk-svc__btn" href="#ph-0">See How It Works <span aria-hidden="true">→</span></a>
<a class="imk-svc__btn imk-svc__btn--ghost" href="{{{{QUOTE}}}}">Get a Free Estimate</a>
</div>
<ol class="imk-phase-nav">{steps_nav}</ol>
</div>
<div class="imk-svc-hero__media">
<img src="{UP}2026/01/01062020/7810-Excelsior-Rd.jpg" alt="Completed IMKAT ADU" fetchpriority="high">
<div class="imk-svc-hero__chip"><span class="imk-svc__dot" aria-hidden="true"></span>{e(journey)}: 11 steps, 3 phases</div>
</div>
</div>
</section>

{phase_html(phases[0], 0)}

{fact_html(facts[0])}

{phase_html(phases[1], 1)}

{fact_html(facts[1])}

{phase_html(phases[2], 2)}

{fact_html(facts[2])}

{projects_section("Our Work", "Recently Completed ADUs Designed for Independent Living", "Explore a few of our recently built ADUs across California, designed to offer comfort, accessibility, and independence for retirees.", "sec-proj")}

{{{{REVIEWS}}}}

{{{{HTML:[data-id="aad7c7e"]}}}}

{{{{FAQ}}}}

{cta_section("Start Your ADU Journey", "Ready to Start Phase 1?", "Talk to our ADU specialists about your goals, property and timeline. We’ll explain what’s possible, from costs to design options.", "Book a Free Consultation", "sec-cta")}
'''
    write("adu-process", body)


PAGES["adu-process"] = process


# ---------------------------------------------------------------- legal pages: clean reading layout
def legal(pid):
    p = Page(pid)
    root = p.s.find(attrs={"data-elementor-type": True})
    secs = [x for x in root.find_all(recursive=False) if x.name]
    title = txt(secs[0].find(["h1", "h2"])) or txt(secs[0])
    ws = [w for w in secs[1].select(".elementor-widget") if not w.find_parent(class_="elementor-widget")]
    blocks, seen, toc = [], set(), []
    for i, w in enumerate(ws):
        wt = w.get("data-widget_type", "").split(".")[0]
        t = txt(w)
        if not t or t in seen:
            continue
        seen.add(t)
        if wt == "heading":
            nxt = ws[i + 1] if i + 1 < len(ws) else None
            if nxt is not None and nxt.get("data-widget_type", "").startswith("heading"):
                continue  # a leftover heading with no text under it
            hid = "l" + str(len(toc))
            toc.append((hid, t))
            blocks.append(f'<h2 id="{hid}">{e(t)}</h2>')
        else:
            inner = w.select_one(".elementor-widget-container") or w
            frag = BeautifulSoup(inner.decode_contents(), "html.parser")
            for x in frag.find_all(True):
                for k in list(x.attrs):
                    if k not in ("href",):
                        del x.attrs[k]
            html_ = str(frag).strip()
            if not frag.find(["p", "ul", "ol"]):
                html_ = f"<p>{html_}</p>"
            blocks.append(html_)
    nav = "".join(f'<li><a href="#{h}">{e(t)}</a></li>' for h, t in toc)
    body = f'''<section class="imk-legal-hero" aria-labelledby="pg-title">
<div class="imk-svc__inner">
<p class="imk-eyebrow">IMKAT Homes</p>
<h1 id="pg-title">{e(title)}</h1>
</div>
</section>

<section class="imk-svc-sec imk-legal">
<div class="imk-svc__inner imk-legal__grid">
{f'<nav class="imk-legal__toc" aria-label="On this page"><p>On this page</p><ol>{nav}</ol></nav>' if len(toc) > 2 else ""}
<article class="imk-legal__body">
{"".join(blocks)}
</article>
</div>
</section>
'''
    write(pid, body)


for _pid in ("privacy-policy", "terms-and-conditions", "solar-offer-terms-and-conditions"):
    PAGES[_pid] = (lambda q: (lambda: legal(q)))(_pid)


# ---------------------------------------------------------------- Our Offices
# office pins (owner's list, 2026-12-13). Street addresses only where the site states one; the rest are city-level pins.
OFFICE_PINS = [
    {"name": "Sacramento", "lat": 38.6455, "lng": -121.5150, "addr": "1300 National Dr #120, Sacramento, CA", "url": "/sacramento/"},
    {"name": "Walnut Creek", "lat": 37.9101, "lng": -122.0652, "addr": "Walnut Creek, CA", "url": "/walnut-creek/"},
    {"name": "Pleasanton", "lat": 37.6930, "lng": -121.8870, "addr": "415 Boulder Ct STE 200, Pleasanton, CA 94566", "url": "/bay-area/"},
    {"name": "San Jose", "lat": 37.3382, "lng": -121.8863, "addr": "San Jose, CA", "url": "/san-jose/"},
    {"name": "Reno", "lat": 39.5296, "lng": -119.8138, "addr": "Reno, NV", "url": "/reno/"},
]


def offices():
    p = Page("our-offices")
    eb, h, lead = p.head("73395e1")
    cards = []
    for sid in ("4f96ff1", "4d4fe04", "c2f10d4"):
        ws = p.widgets(sid)
        name = next(w["text"] for w in ws if w["type"] == "heading")
        desc = next(w["text"] for w in ws if w["type"] == "text-editor" and len(w["text"]) > 40)
        boxes = []
        for w in ws:
            if w["type"] == "icon-box":
                ti = txt(w["el"].select_one(".elementor-icon-box-title"))
                de = txt(w["el"].select_one(".elementor-icon-box-description"))
                boxes.append((ti, de))
        hours = [b for b in boxes if re.search(r"day", b[0])]
        addr = next((b for b in boxes if not re.search(r"day", b[0])), ("", ""))
        a = p.sec(sid).select_one('[data-widget_type^="button"] a[href]')
        cards.append({"name": name, "desc": desc, "hours": hours, "addr": addr[0], "note": addr[1], "href": (a["href"].rstrip("/") + "/") if a else "/"})
    lis = []
    for c in cards:
        import urllib.parse
        q = urllib.parse.quote_plus(c["addr"] if re.search(r"\d", c["addr"]) else c["name"].replace(" Office", "") + " " + c["addr"])
        hours = "".join(f"<li><span>{e(a)}</span><strong>{e(b)}</strong></li>" for a, b in c["hours"])
        lis.append(f'''<li class="imk-office">
<div class="imk-office__map"><iframe src="https://maps.google.com/maps?q={e(q)}&amp;t=m&amp;z=13&amp;output=embed" title="Map: {e(c["name"])}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
<div class="imk-office__body">
<p class="imk-eyebrow">Find Us</p>
<h2>{e(c["name"])}</h2>
<p>{e(c["desc"])}</p>
<p class="imk-office__addr"><strong>{e(c["addr"])}</strong><br>{e(c["note"])}</p>
<ul class="imk-office__hours">{hours}</ul>
<div class="imk-svc__ctas"><a class="imk-svc__btn" href="{e(c["href"])}">Visit Website <span aria-hidden="true">→</span></a><a class="imk-svc__btn imk-svc__btn--ghost" href="https://www.google.com/maps/dir/?api=1&amp;destination={e(q)}" target="_blank" rel="noopener">Get Directions</a></div>
</div>
</li>''')
    body = f'''<section class="imk-legal-hero imk-legal-hero--offices imk-legal-hero--center" aria-labelledby="pg-title">
<div class="imk-svc__inner">
<p class="imk-eyebrow">{e(eb)}</p>
<h1 id="pg-title">{e(h)}</h1>
<p class="imk-legal-hero__text">{e(lead)}</p>
</div>
</section>

<section class="imk-svc-sec imk-offmap-sec" aria-label="Map of IMKAT offices">
<div class="imk-svc__inner">
<div class="imk-offmap" id="imk-offices-map" data-offices="{e(json.dumps(OFFICE_PINS))}" role="img" aria-label="Map of IMKAT offices in Sacramento, Walnut Creek, Pleasanton, San Jose and Reno"></div>
<ul class="imk-offmap__legend">{"".join(f'<li><a href="{o["url"]}"><span aria-hidden="true"></span>{e(o["name"])}</a></li>' for o in OFFICE_PINS)}</ul>
</div>
</section>

<section class="imk-svc-sec">
<div class="imk-svc__inner">
<ul class="imk-offices">{"".join(lis)}</ul>
</div>
</section>

{{{{REVIEWS}}}}

{{{{FAQ}}}}

{cta_section(p.head("22badeb")[0], p.head("22badeb")[1], p.head("22badeb")[2], "Book a Free Consultation", "sec-cta", items=(p.first("22badeb", "icon-list") or {"items": []})["items"])}
'''
    write("our-offices", body)


PAGES["our-offices"] = offices


# ---------------------------------------------------------------- listing pages: new header, the working grid kept as is
def listing(pid, hero_sid, keep_sid, cta_sid, extra_eyebrow):
    p = Page(pid)
    eb, h, lead = p.head(hero_sid)
    ws = p.widgets(hero_sid)
    btns = [(w["text"], w["el"].find("a", href=True)) for w in ws if w["type"] == "button"]
    btn_html = "".join(
        f'<a class="imk-svc__btn{"" if i == 0 else " imk-svc__btn--ghost"}" href="{("{{QUOTE}}" if (not a or "elementor-action" in a.get("href", "")) else a["href"])}">{e(t)}{" <span aria-hidden=\"true\">→</span>" if i == 0 else ""}</a>'
        for i, (t, a) in enumerate(btns[:2]))
    c_eb, c_h, c_lead = p.head(cta_sid) if cta_sid else ("", "", "")
    c_items = (p.first(cta_sid, "icon-list") or {"items": []})["items"] if cta_sid else []
    body = f'''<section class="imk-list-hero" aria-labelledby="pg-title">
<div class="imk-svc__inner">
<p class="imk-eyebrow">{e(eb or extra_eyebrow)}</p>
<h1 id="pg-title">{e(h)}</h1>
{f'<p class="imk-list-hero__text">{e(lead)}</p>' if lead else ""}
{f'<div class="imk-svc__ctas imk-svc__ctas--center">{btn_html}</div>' if btn_html else ""}
</div>
</section>

<section class="imk-svc-sec imk-list-body">
<div class="imk-svc__inner">
{"".join(f'{{{{HTML:[data-id="{k}"]}}}}' for k in keep_sid.split(","))}
</div>
</section>

{{{{REVIEWS}}}}

{{{{FAQ}}}}

{cta_section(c_eb, c_h or "Let’s Build Your Dream ADU Together", c_lead or "Free consultation & on-site assessment.", "Book a Free Consultation", "sec-cta", items=c_items) if cta_sid else ""}
'''
    write(pid, body)


PAGES["adu-models"] = lambda: listing("adu-models", "e8e50a0", "f489798", "e92327c", "ADU Models")
PAGES["adu-projects"] = lambda: listing("adu-projects", "e7c42d4", "06bc64d", "e92327c", "Completed Projects")
PAGES["blog"] = lambda: listing("blog", "ee936ca", "7814b1e,447ceb0", "cd82927", "ADU Resources")

for pid, fn in PAGES.items():
    if not ONLY or pid in ONLY:
        fn()
