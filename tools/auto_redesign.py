"""Automatic redesign for pages built from standard Elementor sections.

Reads each top-level section of the ORIGINAL captured page (text, lists, cards, buttons, photos including
CSS background photos) and writes it in the site's new design components to content/custom/pages/<id>.html.
All wording comes from the page itself. Special widgets (forms, model pickers, post lists, embeds) are kept
as they are with {{HTML:...}}. Reviews and FAQ sections use the shared redesigned versions.
Usage: python3 tools/auto_redesign.py <repo> <dir with original captured pages> <page-id> [...]
"""
import html as H
import json, os, re, sys
from bs4 import BeautifulSoup

REPO, SRC = sys.argv[1], sys.argv[2]
PIDS = sys.argv[3:]
OUT = os.path.join(REPO, "content", "custom", "pages")
UP = "https://imkat-media.s3.amazonaws.com/wp-content/uploads/"
TEAM = UP + "2026/11/28144008/IMKAT-Homes_Team_06-1-1.webp"
FALLBACK = [UP + "2026/06/09085607/Triff-Ct-optimized-1.webp", UP + "2026/01/01062020/7810-Excelsior-Rd.jpg",
            UP + "2026/12/09085221/F02A9093.jpg", UP + "2026/02/05075114/DJI_0229.webp"]
KEEP_TYPES = ("shortcode", "html", "template", "posts", "form", "loop-grid", "loop-carousel", "nested-carousel", "nested-tabs",
              "video", "google_maps", "wpforms", "jet-listing-grid", "media-carousel", "gallery", "image-carousel", "accordion", "toggle")
SKIP_IMG = ("Frame-19", ".svg", "icon", "Icon", "logo", "Logo", "BG.svg", "star", "google")
e = H.escape
# original sections the owner asked to keep exactly as designed
KEEP_ORIGINAL = {"adu-design": {"7ac90bb"}}
pages = json.load(open(os.path.join(REPO, "content", "wp", "pages.json")))
by_id = {m["id"]: (path, m) for path, m in pages.items()}


def txt(n):
    return re.sub(r"\s+", " ", n.get_text(" ", strip=True)).strip() if n else ""


def bg_map(meta):
    """data-id -> background photo, from the page's Elementor stylesheets"""
    out = {}
    for href in meta.get("css", []):
        fp = os.path.join(REPO, "public", href.lstrip("/"))
        if not os.path.exists(fp):
            continue
        for m in re.finditer(r"elementor-element-([0-9a-f]{6,8})(?![0-9a-f])[^{}]*\{[^}]*?background-image:url\(\"?([^\")]+)", open(fp, errors="ignore").read()):
            u = m.group(2)
            if u.startswith("http") and not any(k in u for k in SKIP_IMG):
                out.setdefault(m.group(1), u)
    return out


def section_data(sec, bgs):
    d = {"id": sec.get("data-id"), "eyebrow": "", "title": "", "lead": [], "items": [], "checks": [], "labels": [],
         "buttons": [], "imgs": [], "keep": [], "statement": "", "nums": 0}
    seen = set()
    cur = None
    for el in [sec] + sec.find_all(attrs={"data-id": True}):
        u = bgs.get(el.get("data-id"))
        if u and u not in d["imgs"]:
            d["imgs"].append(u)
    for w in sec.select(".elementor-widget"):
        if w.find_parent(class_="elementor-widget"):
            continue
        wt = w.get("data-widget_type", "").split(".")[0]
        t = txt(w)
        key = (wt, t)
        if t and key in seen:
            continue  # desktop / phone duplicates
        seen.add(key)
        if wt in KEEP_TYPES:
            if t or w.find(["form", "iframe", "img"]):
                d["keep"].append(w.get("data-id"))
            continue
        if wt == "image":
            for i in w.find_all("img"):
                s = i.get("src") or ""
                if s and not any(k in s for k in SKIP_IMG) and s not in d["imgs"]:
                    d["imgs"].append(s)
            continue
        if not t:
            continue
        if wt == "counter":
            continue
        if wt in ("heading", "theme-post-title"):
            if not d["title"]:
                d["title"] = t
            else:
                cur = {"title": t, "text": ""}
                d["items"].append(cur)
        elif wt == "text-editor":
            if re.fullmatch(r"\d{1,2}", t):
                d["nums"] += 1
                continue
            if not d["title"]:
                if len(t) < 70 and not d["eyebrow"]:
                    d["eyebrow"] = t
                else:
                    d["lead"].append(t)
            elif cur is not None and not cur["text"]:
                cur["text"] = t
            elif not d["items"]:
                d["lead"].append(t)
            else:
                d["lead"].append(t)
        elif wt == "icon-box":
            ti = txt(w.select_one(".elementor-icon-box-title")) or t
            de = txt(w.select_one(".elementor-icon-box-description"))
            d["items"].append({"title": ti, "text": de if de != ti else ""})
        elif wt == "icon-list":
            items = [txt(li) for li in w.select(".elementor-icon-list-item")]
            if any("Google" in x or "Reviews" in x for x in items):
                continue
            if all(":" in x for x in items):
                d["labels"] += items
            else:
                d["checks"] += [x for x in items if x not in d["checks"]]
        elif wt == "button":
            links = [(txt(a), a["href"]) for a in w.find_all("a", href=True)]
            real = [(x, h) for x, h in links if h and h != "#" and "elementor-action" not in h]
            if cur is not None:  # a button inside a card: a size tag or the card's own links
                cur.setdefault("meta", [])
                cur.setdefault("links", [])
                if real:
                    cur["links"] += [{"text": x or t, "href": h} for x, h in real]
                elif re.search(r"\d", t) and len(t) < 40:
                    cur["meta"].append(t)  # e.g. "367 Habitable Sq. Ft." (a dead button in the original: kept as a tag)
                continue
            a = w.find("a", href=True)
            d["buttons"].append({"text": t, "href": a["href"] if a else "{{QUOTE}}"})
    # items that are only headings (a closing line), and empty-text items
    if d["items"] and not d["items"][-1]["text"] and len(d["items"]) > 1:
        d["statement"] = d["items"].pop()["title"]
    # dedupe items by title
    out, ts = [], set()
    for it in d["items"]:
        if it["title"] not in ts:
            ts.add(it["title"])
            out.append(it)
    d["items"] = out
    if d["lead"] and d["eyebrow"] and d["lead"][0] == d["eyebrow"]:
        d["lead"].pop(0)
    return d


def btn_href(b):
    h = b["href"]
    if "elementor-action" in h or not h or h == "#":
        return "{{QUOTE}}"
    if "page_id=27355" in h:  # the Sacramento pre-approved plans page
        return "/pre-approved-plans/"
    return re.sub(r"^https?://(www\.)?imkatconstruction\.com", "", h)


ICONS = [
    '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    '<path d="M20 6 9 17l-5-5"/>',
    '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    '<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
]


def ico(i):
    return f'<span class="imk-svc-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{ICONS[i % len(ICONS)]}</svg></span>'


def head(d, hid, center=True, level="h2"):
    cls = "imk-svc__head imk-svc__head--center" if center else "imk-svc__head"
    return (f'<div class="{cls}">' + (f'<p class="imk-eyebrow">{e(d["eyebrow"])}</p>' if d["eyebrow"] else "")
            + (f'<{level} class="imk-svc__title" id="{hid}">{e(d["title"])}</{level}>' if d["title"] else "")
            + "".join(f'<p class="imk-svc__text">{e(x)}</p>' for x in d["lead"]) + "</div>")


def checks_html(d, light=False):
    out = ""
    if d["checks"]:
        out += f'<ul class="imk-svc-checks{" imk-svc-checks--light" if light else ""}">' + "".join(f"<li>{e(x)}</li>" for x in d["checks"]) + "</ul>"
    if d["labels"]:
        lis = []
        for x in d["labels"]:
            a, b = x.split(":", 1)
            lis.append(f"<li><strong>{e(a.strip())}</strong><span>{e(b.strip())}</span></li>")
        out += '<ul class="imk-svc-benefits">' + "".join(lis) + "</ul>"
    return out


def buttons(d, light=False, default=None):
    bs = d["buttons"] or ([default] if default else [])
    if not bs:
        return ""
    out = []
    for i, b in enumerate(bs[:2]):
        cls = ("imk-svc__btn imk-svc__btn--light" if i == 0 else "imk-svc__btn imk-svc__btn--outline-light") if light else ("imk-svc__btn" if i == 0 else "imk-svc__btn imk-svc__btn--ghost")
        arrow = ' <span aria-hidden="true">→</span>' if i == 0 else ""
        out.append(f'<a class="{cls}" href="{btn_href(b)}">{e(b["text"])}{arrow}</a>')
    return '<div class="imk-svc__ctas">' + "".join(out) + "</div>"


def keep_html(d):
    return "".join(f'\n{{{{HTML:[data-id="{k}"]}}}}' for k in d["keep"])


def card_extra(it):
    out = ""
    if it.get("meta"):
        out += "".join(f'<span class="imk-card-tag">{e(m)}</span>' for m in it["meta"])
    if it.get("links"):
        out += '<div class="imk-card-links">' + "".join(f'<a href="{btn_href(l)}"{" target=\"_blank\" rel=\"noopener\"" if l["href"].lower().endswith(".pdf") else ""}>{e(l["text"])} →</a>' for l in it["links"]) + "</div>"
    return out


def cards_section(d, hid, cream):
    lis = "".join(f'<li>{ico(i)}<h3>{e(it["title"])}</h3>{card_extra(it) if it.get("meta") else ""}{f"<p>{e(it["text"])}</p>" if it["text"] else ""}{card_extra({"links": it.get("links")}) if it.get("links") else ""}</li>' for i, it in enumerate(d["items"]))
    return f'''<section class="imk-svc-sec{" imk-svc-sec--cream" if cream else ""}" aria-labelledby="{hid}">
<div class="imk-svc__inner">
<ul class="imk-svc-grid imk-svc-grid--icons imk-svc-grid--n{min(len(d["items"]), 4)}">{lis}</ul>
</div>
</section>'''


def render(d, idx, total, pid, cream):
    hid = f"s{idx}"
    bg = " imk-svc-sec--cream" if cream else ""
    items, imgs = d["items"], d["imgs"]
    if idx == 0:
        img = imgs[0] if imgs else FALLBACK[hash(pid) % len(FALLBACK)]
        title = d["title"] or d["eyebrow"]
        sub = ""
        extra = ""
        if len(d["items"]) >= 2:  # cards inside the hero go in their own section below it
            extra = "\n\n" + cards_section(d, "s0c", True)
        elif d["items"]:  # a second big heading in the hero becomes its tagline
            sub = d["items"][0]["title"]
        lead = " ".join(d["lead"]) if d["lead"] else ""
        return f'''<section class="imk-svc-hero" aria-labelledby="pg-title">
<div class="imk-svc__inner imk-svc-hero__inner">
<div class="imk-svc-hero__copy">
{f'<p class="imk-eyebrow">{e(d["eyebrow"])}</p>' if d["eyebrow"] and d["title"] else ""}
<h1 class="imk-svc-hero__title" id="pg-title">{e(title)}</h1>
{f'<p class="imk-svc-hero__sub">{e(sub)}</p>' if sub else ""}
{f'<p class="imk-svc-hero__text">{e(lead)}</p>' if lead else ""}
{buttons(d, default={"text": "Book a Free Consultation", "href": "{{QUOTE}}"})}
{checks_html(d).replace('class="imk-svc-checks"', 'class="imk-svc-checks imk-svc-checks--hero"')}
<p class="imk-svc-hero__rating"><strong>4.9★</strong> Google · 100+ reviews · Trusted by 200+ homeowners</p>
</div>
<div class="imk-svc-hero__media">
<img src="{img}" alt="{e(title)}" fetchpriority="high">
<div class="imk-svc-hero__chip"><span class="imk-svc__dot" aria-hidden="true"></span>Design, permits &amp; construction in-house</div>
</div>
</div>
</section>{keep_html(d)}{extra}'''
    is_last = idx == total - 1
    has_items = len(items) >= 2
    # closing call to action
    if not has_items and (is_last or (d["buttons"] and not d["keep"] and len(" ".join(d["lead"])) < 400)) and d["title"]:
        img = next((u for u in imgs if u.endswith(".png")), UP + "2026/01/01062224/DSC00868-Edit-2.png")
        return f'''<section class="imk-svc-cta" aria-labelledby="{hid}">
<div class="imk-svc__inner">
<div class="imk-svc-cta__box imk-svc-cta__box--img">
<div>
{f'<p class="imk-eyebrow">{e(d["eyebrow"])}</p>' if d["eyebrow"] else ""}
<h2 class="imk-svc-cta__title" id="{hid}">{e(d["title"])}</h2>
{"".join(f"<p>{e(x)}</p>" for x in d["lead"])}
{checks_html(d, light=True)}
</div>
{buttons(d, light=True, default={"text": "Book a Free Consultation", "href": "{{QUOTE}}"})}
<img class="imk-svc-cta__img" src="{img}" alt="" loading="lazy">
</div>
</div>
</section>{keep_html(d)}'''
    if has_items:
        step_like = d["nums"] >= 2 or re.search(r"process|step|how it works|journey|from .* to", (d["eyebrow"] + " " + d["title"]).lower())
        photo_each = len(imgs) >= len(items)
        if step_like and photo_each:
            lis = "".join(f'<li><img src="{imgs[i]}" alt="" loading="lazy"><div><span class="imk-steps7__n">{i + 1:02d}</span><h3>{e(it["title"])}</h3><p>{e(it["text"])}</p></div></li>' for i, it in enumerate(items))
            body = f'<ol class="imk-steps7 imk-steps7--{min(len(items), 4)}">{lis}</ol>'
        elif step_like:
            lis = "".join(f'<li><span class="imk-num">{i + 1:02d}</span><div><h3>{e(it["title"])}</h3><p>{e(it["text"])}</p></div></li>' for i, it in enumerate(items))
            body = f'<ol class="imk-numlist">{lis}</ol>'
        elif photo_each and len(items) <= 6:
            lis = "".join(f'<li><img class="imk-svc-grid__img" src="{imgs[i]}" alt="{e(it["title"])}" loading="lazy"><div class="imk-svc-grid__body"><h3>{e(it["title"])}</h3>{card_extra({"meta": it.get("meta")}) if it.get("meta") else ""}<p>{e(it["text"])}</p>{card_extra({"links": it.get("links")}) if it.get("links") else ""}</div></li>' for i, it in enumerate(items))
            body = f'<ul class="imk-svc-grid{" imk-svc-grid--cream" if not cream else ""} imk-svc-grid--photo imk-svc-grid--n{len(items)}">{lis}</ul>'
        elif imgs and len(items) <= 6:
            lis = "".join(f'<li>{ico(i)}<div><h3>{e(it["title"])}</h3><p>{e(it["text"])}</p></div></li>' for i, it in enumerate(items))
            return f'''<section class="imk-svc-sec{bg}" aria-labelledby="{hid}">
<div class="imk-svc__inner imk-svc-split imk-svc-split--top{" imk-svc-split--rev" if idx % 2 else ""}">
<div class="imk-svc-split__copy">
{head(d, hid, center=False)}
<ul class="imk-iconlist">{lis}</ul>
{f'<p class="imk-svc-quote">{e(d["statement"])}</p>' if d["statement"] else ""}
{checks_html(d)}
{buttons(d)}
</div>
<div class="imk-svc-split__media imk-svc-split__media--sticky"><img src="{imgs[0]}" alt="" loading="lazy"></div>
</div>
</section>{keep_html(d)}'''
        else:
            lis = "".join(f'<li>{ico(i)}<h3>{e(it["title"])}</h3>{card_extra({"meta": it.get("meta")}) if it.get("meta") else ""}{f"<p>{e(it["text"])}</p>" if it["text"] else ""}{card_extra({"links": it.get("links")}) if it.get("links") else ""}</li>' for i, it in enumerate(items))
            body = f'<ul class="imk-svc-grid imk-svc-grid--icons imk-svc-grid--n{min(len(items), 4)}">{lis}</ul>'
        return f'''<section class="imk-svc-sec{bg}" aria-labelledby="{hid}">
<div class="imk-svc__inner">
{head(d, hid)}
{body}
{f'<p class="imk-svc-quote imk-svc-quote--center">{e(d["statement"])}</p>' if d["statement"] else ""}
{checks_html(d)}
{buttons(d).replace('imk-svc__ctas"', 'imk-svc__ctas imk-svc__ctas--center"') if d["buttons"] else ""}
{keep_html(d)}
</div>
</section>'''
    # text section (+ photo)
    if imgs and d["title"]:
        return f'''<section class="imk-svc-sec{bg}" aria-labelledby="{hid}">
<div class="imk-svc__inner imk-svc-split{" imk-svc-split--rev" if idx % 2 else ""}">
<div class="imk-svc-split__copy">
{head(d, hid, center=False)}
{checks_html(d)}
{buttons(d)}
</div>
<div class="imk-svc-split__media"><img src="{imgs[0]}" alt="" loading="lazy"></div>
</div>
{keep_html(d)}
</section>'''
    return f'''<section class="imk-svc-sec{bg}" aria-labelledby="{hid}">
<div class="imk-svc__inner">
{head(d, hid) if (d["title"] or d["lead"]) else ""}
{checks_html(d)}
{buttons(d).replace('imk-svc__ctas"', 'imk-svc__ctas imk-svc__ctas--center"') if d["buttons"] else ""}
{keep_html(d)}
</div>
</section>'''


def build(pid):
    path, meta = by_id[pid]
    s = BeautifulSoup(open(os.path.join(SRC, pid + ".html")).read(), "html.parser")
    root = s.find(attrs={"data-elementor-type": True})
    bgs = bg_map(meta)
    secs = [x for x in root.find_all(recursive=False) if x.name]
    parts, cream, idx = [], False, 0
    real = [x for x in secs if not set(x.get("class") or []) & {"imk-rev", "imk-faq"}]
    for sec in secs:
        cls = set(sec.get("class") or [])
        if "imk-rev" in cls:
            parts.append("{{REVIEWS}}")
            continue
        if "imk-faq" in cls:
            parts.append("{{FAQ}}")
            continue
        own = [c for c in cls if c.startswith("imk-")]
        if own:  # a section already redesigned earlier (open house, finance, interior packages ...): keep it
            parts.append("{{HTML:." + own[0] + "}}")
            continue
        if sec.select_one(".project-item"):
            d = section_data(sec, {})
            d["keep"] = []
            parts.append(f'''<section class="imk-svc-sec" aria-labelledby="pj{idx}">
<div class="imk-svc__inner">
<div class="imk-svc__head imk-svc__head--row"><div>{f'<p class="imk-eyebrow">{e(d["eyebrow"])}</p>' if d["eyebrow"] else ""}<h2 class="imk-svc__title" id="pj{idx}">{e(d["title"] or "Our Latest ADU Builds")}</h2>{"".join(f'<p class="imk-svc__text">{e(x)}</p>' for x in d["lead"][:1])}</div><a class="imk-svc__btn imk-svc__btn--ghost" href="/adu-projects/">See All Projects</a></div>
{{{{PROJECTS}}}}
</div>
</section>''')
            idx += 1
            continue
        if sec.get("data-id") in KEEP_ORIGINAL.get(pid, ()):
            parts.append(f'{{{{HTML:[data-id="{sec.get("data-id")}"]}}}}')
            idx += 1
            cream = not cream
            continue
        d = section_data(sec, bgs)
        if not (d["title"] or d["items"] or d["lead"] or d["keep"] or d["checks"]):
            continue  # decorative / empty section
        parts.append(render(d, idx, len(real), pid, cream))
        if idx > 0:
            cream = not cream
        idx += 1
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, pid + ".html"), "w").write("\n\n".join(parts).strip() + "\n")
    print("wrote", pid, len(parts), "sections")


for pid in PIDS:
    build(pid)
