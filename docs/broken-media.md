# E15: Broken Images & In-Page Links Check

Date checked: `2026-12-17`. Branch: `antigravity/broken-media`.
Scanned all **880 pages** (`qa/seo-baseline.json` + 46 office pages + 20 Reno guides) on our production server (`port 3022`), checking `<main>` images (`1,627` unique `src` URLs + `15` `data-lazy` URLs) and `<main>` internal links (`743` unique paths), and comparing in-page `<a href>` targets against `https://imkatconstruction.com`.

---

## Summary

- **Broken / 404 / empty images:** **`0`** (all `1,627` `<img src>` and `15` `data-lazy` images across all `880` pages returned HTTP `200`).
- **Broken / 404 in-page links:** **`0`** (all `743` unique internal links inside `<main>` returned `200` or redirected cleanly to `200`).
- **In-page links that go to a different page than live:** **`5` specific slug diffs** + **`543` office-prefix links** (listed below).

---

## 1. Specific In-Page Link Differences vs Live

| Page | Link Text | Live has | We have | How bad it is |
|---|---|---|---|---|
| `/open-event/` | `View Details` | `/events/748-sqft-adu-open-house/`, `/events/duplex-adu-open-house/` | `/events/746-sqft-adu-open-house/`, `/events/coffee-and-adus-in-concord/`, `/events/duplex-adu-open-house/` (`746` vs live `748` slug) | **medium** |
| `/sacramento/` | `Parkway` | `/sacramento/cities/parkway-adu-builder/` | `/sacramento/cities/` (no individual Parkway city page) | **low** |
| `/sacramento/` | `Rocklin` | `/sacramento/cities/rocklin-adu-builder/` | `/cities/rocklin/` | ok (canonical slug) |
| `/bay-area/` | `Fremont` | `/bay-area/cities/fremont-adu-builder/` | `/cities/fremont/` | ok (canonical slug) |
| `/san-jose/` | `Saratoga` | `/san-jose/cities/saratoga-adu-builder/` | `/cities/saratoga/` | ok (canonical slug) |

---

## 2. Office-Site Prefix Links (`543` links across `/bay-area/*`, `/san-jose/*`, `/walnut-creek/*`, `/sacramento/*`)

| Pages | Link Type | Live has | We have | How bad it is |
|---|---|---|---|---|
| `/bay-area/*`, `/san-jose/*`, `/walnut-creek/*`, `/sacramento/*` | Project cards, Areas We Serve city links, model links, blog cards inside `<main>` | Keeps office prefix (e.g. `/bay-area/project/model-a3-adu/`, `/bay-area/cities/alameda-adu-builder/`). | Links directly to main-site path (e.g. `/project/model-a3-adu/`, `/cities/alameda-adu-builder/`), since shared slugs live on main and `/<office>/<shared-slug>/` 308-redirects to main. | ok (intentional routing) |
