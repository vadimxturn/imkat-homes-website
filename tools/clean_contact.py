"""Redesign the Contact page on both sites: one clean section (intro, contact rows, map, form card).

Replaces the photo strip (174841e), the contact section (d1fc5e3) and the map strip (bc1e0d3).
The form keeps its name, hidden fields and field names, so app.js still posts it to /api/lead/.
Usage: python3 tools/clean_contact.py <repo>
"""
import os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
PAGES = ["contact-us.html", "reno/reno-contact-us.html"]

ICON = {
    "phone": '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    "pin": '<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
}


def icon(name):
    return ('<span class="imk-contact__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" '
            'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ICON[name] + '</svg></span>')


def text(node):
    return re.sub(r"\s+", " ", node.get_text(" ", strip=True)) if node else ""


def field(label, name, kind="input", type_="text", placeholder="", required=False, half=False, auto=""):
    req = " required" if required else ""
    star = ' <i aria-hidden="true">*</i>' if required else ""
    fid = "imk-c-" + name
    ac = f' autocomplete="{auto}"' if auto else ""
    if kind == "textarea":
        ctrl = f'<textarea id="{fid}" name="form_fields[{name}]" rows="4" placeholder="{placeholder}"{req}></textarea>'
    else:
        ctrl = f'<input id="{fid}" type="{type_}" name="form_fields[{name}]" placeholder="{placeholder}"{ac}{req}>'
    cls = "imk-contact__field" + (" imk-contact__field--half" if half else "")
    return f'<div class="{cls}"><label for="{fid}">{label}{star}</label>{ctrl}</div>'


def build(soup):
    sec = soup.find(attrs={"data-id": "d1fc5e3"})
    if sec is None:
        return None
    lead = text(sec.find(attrs={"data-id": "79ea0b4"}))
    email_a = sec.find(attrs={"data-id": "45899a5"}).find("a", href=re.compile("^mailto:"))
    email = email_a["href"][7:]
    phone = text(sec.find(attrs={"data-id": "074c63e"}).find(class_="elementor-icon-box-title"))
    tel = "+1" + re.sub(r"\D", "", phone)[-10:]
    addr = text(sec.find(attrs={"data-id": "9780c5e"}).find(class_="elementor-icon-box-title"))
    directions = sec.find(attrs={"data-id": "ccbf94e"}).find("a")["href"]
    form = sec.find("form")
    hidden = "".join(str(i) for i in form.find_all("input", type="hidden"))
    form_name = form.get("name", "Contact Us Form")
    mp = soup.find(attrs={"data-id": "bc1e0d3"})
    iframe = mp.find("iframe") if mp else None
    map_src = iframe["src"] if iframe else "https://maps.google.com/maps?q=IMKAT%20Homes%20ADU%20Builder&t=m&z=14&output=embed&iwloc=near"

    fields = "".join([
        field("First name", "name", placeholder="John", required=True, half=True, auto="given-name"),
        field("Last name", "last", placeholder="Doe", required=True, half=True, auto="family-name"),
        field("Phone", "phone", type_="tel", placeholder="(916) 555-7890", required=True, half=True, auto="tel"),
        field("Email", "email", type_="email", placeholder="john@example.com", required=True, half=True, auto="email"),
        field("Subject", "subject", placeholder="Building a new backyard ADU"),
        field("Message", "message", kind="textarea", placeholder="Tell us a bit about your project goals or questions…", required=True),
    ])

    return f"""<section class="imk-contact" aria-labelledby="imk-contact-title">
<div class="imk-contact__inner">
<div class="imk-contact__intro">
<p class="imk-contact__eyebrow"><span></span>We’re here to help</p>
<h1 class="imk-contact__title" id="imk-contact-title">Contact IMKAT Homes</h1>
<p class="imk-contact__text">{lead}</p>
<div class="imk-contact__list">
<a class="imk-contact__item" href="tel:{tel}">{icon("phone")}<span class="imk-contact__body"><small>Call us</small><strong>{phone}</strong><em>Talk to our ADU specialists directly.</em></span></a>
<a class="imk-contact__item" href="mailto:{email}">{icon("mail")}<span class="imk-contact__body"><small>Email us</small><strong>{email}</strong><em>Estimates, partnerships, or general questions.</em></span></a>
<a class="imk-contact__item" href="{directions}" target="_blank" rel="noopener">{icon("pin")}<span class="imk-contact__body"><small>Visit our office</small><strong>{addr}</strong><em>Get directions →</em></span></a>
</div>
</div>
<div class="imk-contact__map"><iframe src="{map_src}" title="IMKAT Homes office map" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
<div class="imk-contact__card">
<h2 class="imk-contact__card-title">Let us know how we can help</h2>
<p class="imk-contact__card-text">Send a message and our team will get back to you within one business day.</p>
<form class="elementor-form imk-contact__form" method="post" name="{form_name}" aria-label="{form_name}">
{hidden}
<div class="imk-contact__fields">{fields}</div>
<button type="submit" class="imk-contact__submit">Send message</button>
</form>
</div>
</div>
</section>"""


for rel in PAGES:
    fp = os.path.join(REPO, "content", "wp", "html", rel)
    if not os.path.exists(fp):
        print("missing", rel)
        continue
    soup = BeautifulSoup(open(fp).read(), "html.parser")
    new = build(soup)
    if new is None:
        print("already clean or not found:", rel)
        continue
    soup.find(attrs={"data-id": "d1fc5e3"}).replace_with(BeautifulSoup(new, "html.parser"))
    for did in ("174841e", "bc1e0d3"):
        node = soup.find(attrs={"data-id": did})
        if node is not None:
            node.decompose()
    open(fp, "w").write(str(soup))
    print("contact:", rel)
