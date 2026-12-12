"""Build content/cities/cities.json: one record per city page (existing pages + new coverage cities).

Existing pages keep their URL, title, description, schema, hero photo and city-specific copy.
Missing pieces fall back to shared copy with the city and county filled in.
Run once (or when re-extracting); the JSON is the source for the static pages and the CMS import.
Usage: python3 tools/extract_cities.py <repo>
"""
import json, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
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
        "cta": f"Every {name} lot has its own layout, utility picture and numbers, so the estimate that matters is the one based on your actual property. We’ll walk your lot, run the numbers and give you an honest picture of what’s possible, free and with no obligation.",
    }


NEW_SLUGS = {n.lower().replace(" ", "-") for n in NEW}
pages = json.load(open(os.path.join(REPO, "content", "wp", "pages.json")))
hero = json.load(open("/tmp/city_hero.json")) if os.path.exists("/tmp/city_hero.json") else {}
out = []
for path, m in sorted(pages.items()):
    if not re.match(r"^/cities/[^/]+/$", path) or m.get("id", "").startswith("cities-") and path.strip("/").split("/")[-1].replace("-adu-builder", "") in NEW_SLUGS:
        continue
    s = BeautifulSoup(open(os.path.join(REPO, "content", "wp", "html", m["id"] + ".html")).read(), "html.parser")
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
    else:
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

# nearby: same county first, then same region, then the closest cities across the region line
NEAR_EXTRA = {"Central Valley": ["Galt", "Elk Grove", "Livermore", "Brentwood", "Antioch", "Pleasanton"],
              "Santa Cruz County": ["Gilroy", "Morgan Hill", "Los Gatos", "Saratoga", "San Jose", "Campbell"]}
for r in out:
    same = [x for x in out if x is not r and x["county"] == r["county"]]
    reg = [x for x in out if x is not r and x["region"] == r["region"] and x not in same]
    extra = [x for n in NEAR_EXTRA.get(r["region"], []) for x in out if x["name"] == n and x is not r and x not in same + reg]
    r["nearby"] = [x["path"] for x in (same + reg + extra)[:8]]

os.makedirs(os.path.join(REPO, "content", "cities"), exist_ok=True)
json.dump(out, open(os.path.join(REPO, "content", "cities", "cities.json"), "w"), ensure_ascii=False, indent=1)
print(len(out), "cities;", sum(1 for x in out if x["isNew"]), "new;", [x["name"] for x in out if not x["county"]])
