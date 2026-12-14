"""Redesigned thank-you pages (/thank-you/, /finance-thank-you/, and the FAQ + projects on /event-thank-you/).

Keeps each page's own wording and buttons. The confirmation block becomes a card with a "what happens next" strip
and the team photo; the old project grid and the old FAQ become the site's current ones (featured projects first,
the redesigned FAQ from the home page). The reviews section is untouched.
Idempotent: a page already done is left alone.  usage: build_thankyou.py REPO
"""
import html as H
import json, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
D = os.path.join(REPO, "content", "landing", "single")
TEAM = "https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/11/28144008/IMKAT-Homes_Team_06-1-1.webp"
e = H.escape
txt = lambda n: re.sub(r"\s+", " ", n.get_text(" ", strip=True)).strip() if n else ""

home = BeautifulSoup(open(os.path.join(REPO, "content", "wp", "html", "home.html")).read(), "html.parser")
FAQ = str(home.select_one("section.imk-faq"))
cards = json.load(open(os.path.join(REPO, "public", "wp", "cards.json")))["projects"][:6]

STEPS = {
    "thank-you": [("We review your details", "Our team looks over your property and project goals."),
                  ("An ADU specialist reaches out", "We contact you to talk through options, costs and timing."),
                  ("Your free consultation", "We plan next steps together, with no cost and no obligation.")],
    "finance-thank-you": [("We review your information", "Our financing team looks over what you sent."),
                          ("Your personalized estimate", "You receive an ADU financing estimate based on your details."),
                          ("Talk it through", "Book a call with our lending partner whenever it suits you.")],
}


def projects_html(sec):
    eb = txt(sec.find(attrs={"data-widget_type": re.compile("^text-editor")}))
    h2 = txt(sec.find(["h2", "h3"]))
    lead = [txt(w) for w in sec.select('[data-widget_type^="text-editor"]') if len(txt(w)) > 40][:1]
    return f'''<section class="imk-svc imk-ty-proj" data-imk-ty-proj>
<div class="imk-svc-sec"><div class="imk-svc__inner">
<div class="imk-svc__head imk-svc__head--row"><div><p class="imk-eyebrow">{e(eb or "Our Work")}</p><h2 class="imk-svc__title">{e(h2)}</h2>{"".join(f'<p class="imk-svc__text">{e(x)}</p>' for x in lead)}</div><a class="imk-svc__btn imk-svc__btn--ghost" href="/adu-projects/">See All Projects</a></div>
<div class="projects-wrapper">{"".join(p["html"] for p in cards)}</div>
</div></div>
</section>'''


def hero_html(pid, sec):
    ws = [w for w in sec.select(".elementor-widget") if not w.find_parent(class_="elementor-widget")]
    eyebrow = next((txt(w) for w in ws if w.get("data-widget_type", "").startswith("text-editor") and len(txt(w)) < 60), "")
    title = next((txt(w) for w in ws if w.get("data-widget_type", "").startswith("heading")), "")
    text = next((txt(w) for w in ws if w.get("data-widget_type", "").startswith("text-editor") and len(txt(w)) >= 60), "")
    btns = []
    for w in ws:
        if w.get("data-widget_type", "").startswith("button"):
            a = w.find("a", href=True)
            if a:
                btns.append((txt(w), a["href"]))
    btn_html = "".join(
        f'<a class="imk-svc__btn{"" if i == 0 else " imk-svc__btn--ghost"}" href="{e(h)}"{" target=\"_blank\" rel=\"noopener\"" if h.startswith("http") else ""}>{e(t)}{" <span aria-hidden=\"true\">→</span>" if i == 0 else ""}</a>'
        for i, (t, h) in enumerate(btns))
    steps = "".join(f'<li><span class="imk-ty__n">{i + 1}</span><div><strong>{e(a)}</strong><span>{e(b)}</span></div></li>' for i, (a, b) in enumerate(STEPS[pid]))
    return f'''<section class="imk-svc imk-ty" data-imk-ty>
<div class="imk-ty__inner">
<div class="imk-ty__card">
<span class="imk-ty__check" aria-hidden="true"><svg viewBox="0 0 52 52" width="52" height="52"><circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M15 27l7 7 15-16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
<p class="imk-eyebrow">{e(eyebrow)}</p>
<h1 class="imk-ty__title">{e(title)}</h1>
<p class="imk-ty__text">{e(text)}</p>
<p class="imk-ty__next">What happens next</p>
<ol class="imk-ty__steps">{steps}</ol>
<div class="imk-svc__ctas">{btn_html}</div>
</div>
<figure class="imk-ty__photo"><img src="{TEAM}" alt="The IMKAT Homes team" loading="eager"><figcaption><span class="imk-svc__dot" aria-hidden="true"></span>Your request is with our team</figcaption></figure>
</div>
</section>'''


done = 0
for pid in ("thank-you", "finance-thank-you", "event-thank-you"):
    fp = os.path.join(D, pid + ".html")
    raw = open(fp).read()
    s = BeautifulSoup(raw, "html.parser")
    root = s.find(attrs={"data-elementor-type": True})
    changed = False
    for sec in list(root.find_all(recursive=False)):
        t = txt(sec)
        if pid in STEPS and not s.select_one("[data-imk-ty]") and "Thank You for Reaching Out" in t:
            sec.replace_with(BeautifulSoup(hero_html(pid, sec), "html.parser"))
            changed = True
        elif "Frequently Asked Questions" in t and "imk-faq" not in (sec.get("class") or []):
            sec.replace_with(BeautifulSoup(FAQ, "html.parser"))
            changed = True
        elif sec.select_one(".project-item") and not sec.has_attr("data-imk-ty-proj"):
            sec.replace_with(BeautifulSoup(projects_html(sec), "html.parser"))
            changed = True
    if changed:
        open(fp, "w").write(str(s))
        done += 1
print("thank-you pages updated:", done)
