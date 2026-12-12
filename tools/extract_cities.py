"""Build content/cities/cities.json: one record per city page (existing pages + new coverage cities).

Existing pages keep their URL, title, description, schema, hero photo and city-specific copy.
Missing pieces fall back to shared copy with the city and county filled in.
Run once (or when re-extracting); the JSON is the source for the static pages and the CMS import.
Usage: python3 tools/extract_cities.py <repo> <dir with the ORIGINAL captured city page HTML>
(never the redesigned output: pages carrying data-imk-custom are refused)
"""
import json, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
SRC = sys.argv[2]
UP = "https://imkat-media.s3.amazonaws.com/wp-content/uploads/"

COUNTY = {
    "Alameda": "Alameda", "American Canyon": "Napa", "Antelope": "Sacramento", "Antioch": "Contra Costa", "Arden-Arcade": "Sacramento",
    "Auburn": "Placer", "Benicia": "Solano", "Berkeley": "Alameda", "Brentwood": "Contra Costa", "Campbell": "Santa Clara",
    "Carmichael": "Sacramento", "Castro Valley": "Alameda", "Citrus Heights": "Sacramento", "Concord": "Contra Costa", "Cupertino": "Santa Clara",
    "Daly City": "San Mateo", "Danville": "Contra Costa", "Davis": "Yolo", "Dixon": "Solano", "Dublin": "Alameda", "El Dorado Hills": "El Dorado",
    "Elk Grove": "Sacramento", "Fair Oaks": "Sacramento", "Fairfield": "Solano", "Folsom": "Sacramento", "Fremont": "Alameda", "Gilroy": "Santa Clara",
    "Gold River": "Sacramento", "Granite Bay": "Placer", "Grass Valley": "Nevada", "Hayward": "Alameda", "Lafayette": "Contra Costa",
    "Land Park": "Sacramento", "Lincoln": "Placer", "Livermore": "Alameda", "Loomis": "Placer", "Los Altos": "Santa Clara", "Los Gatos": "Santa Clara",
    "Martinez": "Contra Costa", "Mill Valley": "Marin", "Milpitas": "Santa Clara", "Morgan Hill": "Santa Clara", "Mountain View": "Santa Clara",
    "Napa": "Napa", "Natomas": "Sacramento", "North Highlands": "Sacramento", "Novato": "Marin", "Oakland": "Alameda", "Orangevale": "Sacramento",
    "Pacifica": "San Mateo", "Palo Alto": "Santa Clara", "Penryn": "Placer", "Placerville": "El Dorado", "Pleasant Hill": "Contra Costa",
    "Pleasanton": "Alameda", "Rancho Cordova": "Sacramento", "Redwood City": "San Mateo", "Richmond": "Contra Costa", "Rio Linda": "Sacramento",
    "Rocklin": "Placer", "Roseville": "Placer", "Sacramento": "Sacramento", "San Francisco": "San Francisco", "San Jose": "Santa Clara",
    "San Leandro": "Alameda", "San Mateo": "San Mateo", "San Rafael": "Marin", "San Ramon": "Contra Costa", "Santa Clara": "Santa Clara",
    "Santa Rosa": "Sonoma", "Saratoga": "Santa Clara", "Sebastopol": "Sonoma", "Sonoma": "Sonoma", "Sunnyvale": "Santa Clara", "Vacaville": "Solano",
    "Vallejo": "Solano", "Vineyard": "Sacramento", "Walnut Creek": "Contra Costa", "West Sacramento": "Yolo", "Woodland": "Yolo",
    # new coverage cities
    "Stockton": "San Joaquin", "Lodi": "San Joaquin", "Tracy": "San Joaquin", "Manteca": "San Joaquin", "Galt": "Sacramento",
    "Yuba City": "Sutter", "Marysville": "Yuba", "Santa Cruz": "Santa Cruz", "Scotts Valley": "Santa Cruz", "Watsonville": "Santa Cruz", "Capitola": "Santa Cruz",
}
GEO = {
    "Alameda": (37.765, -122.242), "American Canyon": (38.175, -122.261), "Antelope": (38.708, -121.330), "Antioch": (38.005, -121.806),
    "Arden-Arcade": (38.602, -121.379), "Auburn": (38.897, -121.077), "Benicia": (38.049, -122.159), "Berkeley": (37.872, -122.273),
    "Brentwood": (37.932, -121.696), "Campbell": (37.287, -121.950), "Carmichael": (38.617, -121.328), "Castro Valley": (37.694, -122.086),
    "Citrus Heights": (38.707, -121.281), "Concord": (37.978, -122.031), "Cupertino": (37.323, -122.032), "Daly City": (37.688, -122.470),
    "Danville": (37.822, -121.999), "Davis": (38.545, -121.741), "Dixon": (38.445, -121.823), "Dublin": (37.702, -121.936),
    "El Dorado Hills": (38.686, -121.082), "Elk Grove": (38.409, -121.372), "Fair Oaks": (38.645, -121.272), "Fairfield": (38.249, -122.040),
    "Folsom": (38.678, -121.176), "Fremont": (37.548, -121.989), "Gilroy": (37.006, -121.568), "Gold River": (38.626, -121.247),
    "Granite Bay": (38.763, -121.164), "Grass Valley": (39.219, -121.061), "Hayward": (37.669, -122.081), "Lafayette": (37.886, -122.118),
    "Land Park": (38.540, -121.502), "Lincoln": (38.892, -121.293), "Livermore": (37.682, -121.768), "Loomis": (38.821, -121.193),
    "Los Altos": (37.385, -122.114), "Los Gatos": (37.227, -121.975), "Martinez": (38.019, -122.134), "Mill Valley": (37.906, -122.545),
    "Milpitas": (37.428, -121.907), "Morgan Hill": (37.130, -121.654), "Mountain View": (37.386, -122.084), "Napa": (38.297, -122.286),
    "Natomas": (38.650, -121.520), "North Highlands": (38.686, -121.373), "Novato": (38.107, -122.570), "Oakland": (37.804, -122.271),
    "Orangevale": (38.679, -121.226), "Pacifica": (37.614, -122.487), "Palo Alto": (37.442, -122.143), "Penryn": (38.852, -121.170),
    "Placerville": (38.730, -120.799), "Pleasant Hill": (37.948, -122.061), "Pleasanton": (37.662, -121.875), "Rancho Cordova": (38.589, -121.303),
    "Redwood City": (37.485, -122.236), "Richmond": (37.936, -122.348), "Rio Linda": (38.691, -121.449), "Rocklin": (38.791, -121.236),
    "Roseville": (38.752, -121.288), "Sacramento": (38.582, -121.494), "San Francisco": (37.775, -122.419), "San Jose": (37.338, -121.886),
    "San Leandro": (37.725, -122.156), "San Mateo": (37.563, -122.325), "San Rafael": (37.974, -122.531), "San Ramon": (37.780, -121.978),
    "Santa Clara": (37.354, -121.955), "Santa Rosa": (38.440, -122.714), "Saratoga": (37.264, -122.023), "Sebastopol": (38.402, -122.824),
    "Sonoma": (38.292, -122.458), "Sunnyvale": (37.369, -122.036), "Vacaville": (38.357, -121.988), "Vallejo": (38.104, -122.257),
    "Vineyard": (38.464, -121.347), "Walnut Creek": (37.910, -122.065), "West Sacramento": (38.580, -121.530), "Woodland": (38.679, -121.773),
    "Stockton": (37.958, -121.291), "Lodi": (38.130, -121.272), "Tracy": (37.740, -121.425), "Manteca": (37.797, -121.216), "Galt": (38.254, -121.300),
    "Yuba City": (39.140, -121.617), "Marysville": (39.146, -121.591), "Santa Cruz": (36.974, -122.031), "Scotts Valley": (37.051, -122.015),
    "Watsonville": (36.910, -121.757), "Capitola": (36.975, -121.953),
}
REGION = {}
for c in ("Sacramento", "Placer", "Yolo", "El Dorado", "Nevada", "Sutter", "Yuba"):
    REGION[c] = "Greater Sacramento"
for c in ("Alameda", "Contra Costa", "Santa Clara", "San Mateo", "San Francisco", "Marin", "Napa", "Solano", "Sonoma"):
    REGION[c] = "San Francisco Bay Area"
REGION["San Joaquin"] = "Central Valley"
REGION["Santa Cruz"] = "Santa Cruz County"

NEW = ["Stockton", "Lodi", "Tracy", "Manteca", "Galt", "Yuba City", "Marysville", "Santa Cruz", "Scotts Valley", "Watsonville", "Capitola"]
NEW_HERO = ["2026/02/05075114/DJI_0229.webp", "2026/12/09085221/F02A9093.jpg", "2026/12/09092659/Deepdale-Drone-2.png",
            "2026/12/09062506/F02A9853.jpg", "2026/09/03045529/penion-ct-adu_3.jpg", "2026/08/26015035/Auburn-Blvd-Ext.png"]


def txt(n):
    return re.sub(r"\s+", " ", n.get_text(" ", strip=True)).strip() if n else ""


def wid(s, i):
    n = s.find(attrs={"data-id": i})
    return txt(n) if n else ""


def defaults(name, county):
    region = REGION.get(county, "Northern California")
    return {
        "intro": f"Looking for a reliable ADU builder in {name}? IMKAT handles custom design, engineering, permitting and construction for backyard homes across {county} County, start to finish, with one team and one contract.",
        "trusted": f"We design and build high-quality ADUs in {name} with a streamlined, end-to-end process. Our in-house team handles plans, engineering, permits and construction, so {name} homeowners get one point of contact, clear pricing and a predictable timeline.",
        "regulations": f"{county} County and {name} rules cover maximum ADU size, setbacks, parking, utility connections, height limits and zoning, and they can vary by lot and neighborhood. Our team tracks current {name} ADU requirements and handles the paperwork, so your plans meet code from the start and move through the city without surprises.",
        "opt_detached": f"A standalone unit fully separate from your main house, ideal for renters or family who want their own entrance and full privacy. A great fit when your {name} lot has room for it.",
        "opt_attached": f"An attached ADU shares a wall with your main house and adds living space without taking up much yard. Sharing utilities and one wall keeps costs down, a strong fit for tighter {name} lots.",
        "opt_garage": f"A garage conversion in {name} reuses your existing foundation, walls and roof, which often means a faster build and a smaller budget than starting from scratch.",
        "estimate": f"Curious what your project would actually cost? As a hands-on ADU builder in {name}, we build every unit to your budget and yard. Costs vary by size, unit type and finish level, so use the calculator for a quick range and we’ll follow up with an exact quote.",
        "process": f"We keep your {name} project moving in four clear stages: we plan around your lot, budget and goals; handle design, engineering and permits in-house; build with our own licensed crew; and hand over a finished ADU ready to live in or rent.",
        "reasons": f"An ADU on your {name} property adds usable living space, can bring in steady rental income, and raises your property’s overall value. It also gives family a private place to live close by, without the cost of buying another home in the {region}.",
        "options": [
            {"title": "Detached ADUs", "text": f"A standalone unit fully separate from your main house, ideal for renters or family who want their own entrance and full privacy. A great fit when your {name} lot has room for it."},
            {"title": "Attached ADUs", "text": f"An attached ADU shares a wall with your main house and adds living space without taking up much yard. Sharing utilities and one wall keeps costs down, a strong fit for tighter {name} lots."},
            {"title": "Garage Conversions", "text": f"A garage conversion in {name} reuses your existing foundation, walls and roof, which often means a faster build and a smaller budget than starting from scratch."},
        ],
        "options_lead": "The right unit depends on your lot, your budget and how you plan to use the space.",
        "h_hero": f"ADU Builders in {name}, CA",
        "h_trusted": f"Trusted ADU Builders for {name} Homeowners", "h_rules": f"{name} ADU Regulations Made Simple",
        "h_options": f"ADU Options That Fit {name} Homes", "h_estimate": f"Estimate Your {name} ADU Cost",
        "h_process": "A Simple, Predictable ADU Process", "h_reasons": f"Smart Reasons to Build an ADU on Your {name} Property",
        "h_cta": f"Request a Free {name} ADU Estimate",
        "projects_text": "From Sacramento to the Bay Area, every IMKAT project reflects craftsmanship, trust and long-term value.",
        "hero_checks": ["200+ ADUs built across California", "Licensed, bonded & insured, CSLB #1094866", "4.9★ from 100+ Google reviews", "Design, permits & construction in-house"],
        "stats": [{"value": "200+", "label": "ADUs designed & built"}, {"value": "4.9★", "label": "Google rating, 100+ reviews"},
                  {"value": "#1094866", "label": "CSLB licensed, bonded & insured"}, {"value": "1 team", "label": "Design, permits & construction"}],
        "cta": f"Every {name} lot has its own layout, utility picture and numbers, so the estimate that matters is the one based on your actual property. We’ll walk your lot, run the numbers and give you an honest picture of what’s possible, free and with no obligation.",
    }


NEW_SLUGS = {n.lower().replace(" ", "-") for n in NEW}
pages = json.load(open(os.path.join(REPO, "content", "wp", "pages.json")))
hero = json.load(open("/tmp/city_hero.json")) if os.path.exists("/tmp/city_hero.json") else {}
out = []
for path, m in sorted(pages.items()):
    if not re.match(r"^/cities/[^/]+/$", path) or m.get("id", "").startswith("cities-") and path.strip("/").split("/")[-1].replace("-adu-builder", "") in NEW_SLUGS:
        continue
    fp = os.path.join(SRC, m["id"] + ".html")
    if not os.path.exists(fp):
        continue
    raw = open(fp).read()
    if "data-imk-custom" in raw:
        sys.exit(f"{fp} is already redesigned; point at the original captured pages")
    s = BeautifulSoup(raw, "html.parser")
    slug = path.strip("/").split("/")[-1]
    key = re.sub(r"-adu-builder$", "", slug)
    name = next((n for n in COUNTY if n.lower().replace(" ", "-") == key), None)
    if not name:
        h1 = txt(s.find("h1"))
        name = re.sub(r",?\s*(California|CA)\b.*", "", re.sub(r".*\bin\s+", "", h1)).strip()
    county = COUNTY.get(name, "")
    d = defaults(name, county)
    bay = s.find(attrs={"data-id": "2f679a42"}) is not None
    if bay:  # Bay Area layout: unique copy per city
        pick = {"intro": "5542bb6e", "trusted": "fc3fb60", "regulations": "374e1840", "opt_detached": "4c56744d", "opt_attached": "690f7ae1",
                "opt_garage": "6d7fad2", "estimate": "10b3c789", "process": "464bd4a7", "reasons": "2b5235fb", "cta": "235d9d28"}
        for k, i in pick.items():
            t = wid(s, i)
            if t:
                d[k] = t
        # headings, option cards, hero checks and stats exactly as written on the page
        def h2(i):
            sec = s.find(attrs={"data-id": i})
            h = sec.find(["h1", "h2", "h3"]) if sec else None
            return txt(h)
        ps = s.find(attrs={"data-id": "646b0e2"})
        pt = [txt(w) for w in (ps.select(".elementor-widget-text-editor, .city-region-projects__desc, [class*=city-region-projects__des]") if ps else []) if len(txt(w)) > 40]
        if pt:
            d["projects_text"] = pt[0]
        hero_sec = s.find(attrs={"data-id": "2f679a42"})
        d["h_hero"] = txt(hero_sec.find("h1")) if hero_sec and hero_sec.find("h1") else ""
        for k, i in (("h_trusted", "206c86de"), ("h_rules", "1b150d67"), ("h_options", "55c1ae07"), ("h_estimate", "7ae276f6"),
                     ("h_process", "513bf337"), ("h_reasons", "65b7d1b9"), ("h_cta", "2eb5df05")):
            d[k] = h2(i) or d[k]
        sec = s.find(attrs={"data-id": "55c1ae07"})
        cards, lead = [], ""
        for w in sec.select(".elementor-widget") if sec else []:
            wt = w.get("data-widget_type", "")
            t = txt(w)
            if not t:
                continue
            if wt.startswith("heading") and w.find("h3"):
                cards.append({"title": t, "text": ""})
            elif wt.startswith("text-editor"):
                if cards and not cards[-1]["text"]:
                    cards[-1]["text"] = t
                elif not cards and not lead and len(t) > 40:
                    lead = t
        if cards:
            d["options"] = cards
        d["options_lead"] = lead or d["options_lead"]
        checks = []
        for li in (hero_sec.select(".elementor-icon-list-item") if hero_sec else []):
            t = txt(li)
            if t and t not in checks and len(t) < 80:
                checks.append(t)
        if checks:
            d["hero_checks"] = checks[:4]
        sec = s.find(attrs={"data-id": "65b7d1b9"})
        if sec:
            hs = [w for w in sec.select(".elementor-widget-heading") if txt(w)]
            nums = [txt(w) for w in hs if re.match(r"^[#\d]", txt(w))]
            labels = [txt(w) for w in sec.select(".elementor-widget-text-editor, .elementor-widget-heading") if txt(w) and not re.match(r"^[#\d]", txt(w)) and len(txt(w)) < 40]
            labels = [l for l in labels if l.lower() not in ("why choose us",)]
            if len(nums) == 4 and len(labels) >= 4:
                d["stats"] = [{"value": n, "label": l} for n, l in zip(nums, labels[-4:])]
    else:
        h1 = s.find("h1")
        if h1:
            d["h_hero"] = re.sub(r"\bbuilders\b", "Builders", txt(h1)).replace(name.lower().capitalize(), name) if name.lower().capitalize() != name else re.sub(r"\bbuilders\b", "Builders", txt(h1))
        t = wid(s, "846cbc5")
        if t:
            d["trusted"] = t
        t = wid(s, "690ee56")
        if t:
            d["process"] = t
    rec = {
        "path": path, "slug": path.strip("/").split("/")[-1], "name": name, "county": county, "region": REGION.get(county, "Northern California"),
        "title": m.get("title", ""), "description": m.get("description", ""), "hero": hero.get(path) or hero.get("/cities/sacramento-adu-builder/", ""),
        "legacy": "bay" if bay else "sac", "isNew": False, **d,
    }
    out.append(rec)

cards = json.load(open(os.path.join(REPO, "public", "wp", "cards.json")))
PROJECT_PHOTOS = [u for u in dict.fromkeys(re.findall(r'src="(https://[^"]+\.(?:webp|jpe?g|png))"', "".join(p["html"] for p in cards["projects"]))) if "ChatGPT" not in u]
heroes = {}
for r in out:
    heroes.setdefault(r["region"], []).append(r["hero"])
for i, name in enumerate(NEW):
    county = COUNTY[name]
    pool = PROJECT_PHOTOS
    slug = name.lower().replace(" ", "-") + "-adu-builder"
    out.append({
        "path": f"/cities/{slug}/", "slug": slug, "name": name, "county": county, "region": REGION[county],
        "title": f"ADU Builders in {name}, CA | IMKAT Homes",
        "description": f"Looking for an ADU builder in {name}, CA? IMKAT designs, permits and builds custom backyard ADUs across {county} County. Free estimate, one team, one contract.",
        "hero": pool[(i * 5 + 3) % len(pool)], "legacy": "new", "isNew": True, **defaults(name, county),
    })

for r in out:
    r["lat"], r["lng"] = GEO[r["name"]]

# nearby: the 8 closest city pages
for r in out:
    near = sorted((x for x in out if x is not r), key=lambda x: (x["lat"] - r["lat"]) ** 2 + ((x["lng"] - r["lng"]) * 0.79) ** 2)
    r["nearby"] = [x["path"] for x in near[:8]]

os.makedirs(os.path.join(REPO, "content", "cities"), exist_ok=True)
json.dump(out, open(os.path.join(REPO, "content", "cities", "cities.json"), "w"), ensure_ascii=False, indent=1)
print(len(out), "cities;", sum(1 for x in out if x["isNew"]), "new;", [x["name"] for x in out if not x["county"]])
