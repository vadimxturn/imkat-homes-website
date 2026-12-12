# Local sites progress (Task C5 — Step 1)

Branch: `session-c/local-sites`
Status: **Step 1 complete, stopped for review.**

## Build & verification

- `npm run build`: **Passed** (`749/749` static pages, **zero warnings** from `lib/localSites.js`).
- Redirect rules (`redirects.mjs`): `51` rules total, max source length `1,437` characters (under the `4,096` limit). Unbuilt paths under `/walnut-creek/`, `/san-jose/`, and `/sacramento/` redirect to the main site with `permanent: false` (`307`).
- Visual / live browser check at `375px` and `1280px`: not run in this environment; recommend checking the three front pages on `npm run start` during review (especially the new `.imk-svc-cta` `$5,000` offer card and the footer/popup phone numbers).

## Pages built (Step 1)

| Address | Copy source | Checks done | Open questions / notes |
|---------|-------------|-------------|------------------------|
| `/walnut-creek/` | `.captures/walnut-creek/home.html` | Single `<h1>`, own title/description/canonical, phone `(925) 940-3904` (`tel:9259403904`) in shell & popups, no `address` in `HomeAndConstructionBusiness` schema, `9/9` FAQ items match `FAQPage` JSON-LD, cost calculator defaults to `Contra Costa`, `12` local cities, no `imkatconstruction.com` body links, no `Subline`/`CTA:`/`.A full-service` | **Offer:** `$5,000` off limited-time discount kept — confirm still active. **Facts:** Hero shows `68 Reviews` (main shows `100+`, reviews widget header shows `110 Google reviews`); Projects heading shows `250+ ADUs` (main shows `Over 200`). **City without main page:** `Diablo` rendered as a non-link chip. **Rules to verify against city page:** `1,000 sq. ft.` cap (2+ bed), `850 sq. ft.` (studio/1-bed on lots `< 15,000 sq. ft.`), `950 sq. ft.` (`20,000+ sq. ft.`), `16 ft.` / `18 ft.` detached height, `25 ft.` attached height, `4 ft.` setbacks, parking exemptions, `"750 sq. ft. or less"` impact-fee rule kept per Gov. Code `66311.5(c)(1)`. |
| `/san-jose/` | `.captures/san-jose/home.html` | Single `<h1>`, own title/description/canonical, phone `(669) 348-3233` (`tel:6693483233`) in shell & popups, no `address` in `HomeAndConstructionBusiness` schema, `9/9` FAQ items match `FAQPage` JSON-LD, cost calculator defaults to `Santa Clara`, `22` local cities, no `imkatconstruction.com` body links | **Offer:** `"sign this quarter take $5,000 off"` kept — confirm still active. **Facts:** Hero shows `68 Reviews` vs `100+`/`110`; Projects heading shows `250+ ADUs`. **Cities without main page (9):** `Alum Rock`, `Burbank`, `East Foothills`, `Fruitdale`, `Lexington Hills`, `Los Altos Hills`, `Monte Sereno`, `San Martin`, `Stanford` rendered as non-link chips (`Saratoga` links to `/cities/saratoga/`). **Rules/pricing to verify:** `$350–$650/sq ft` (`$450–$550` typical), `$2,770/mo` 1-bed rent, 4–5 month permitting median, AB 1033 status. |
| `/sacramento/` | `.captures/sacramento/home.html` | Single `<h1>`, own title/description/canonical, phone `(916) 702-7802` (`tel:9167027802`) in shell & popups, `HomeAndConstructionBusiness` schema includes real office address `1300 National Dr #120, Sacramento, CA 95834`, `9/9` FAQ items match `FAQPage` JSON-LD, cost calculator defaults to `Sacramento`, `70` local cities, no `imkatconstruction.com` body links | **Offer:** `$5,000` off limited-time discount kept — confirm still active. **Facts:** Hero shows `68 Reviews` vs `100+`/`110`; Projects heading shows `Over 200 ADUs`. **City without main page:** `Parkway` rendered as a non-link chip (`Rocklin` links to `/cities/rocklin/`). |

## Copy fixes applied

- Walnut Creek hero subtitle: removed leading period (`".A full-service..."` → `"A full-service..."`).
- Walnut Creek editor notes (`"Creating Spaces Where Families Grow Closer Subline"` and `"CTA: Build Your Walnut Creek ADU Today"`) do not appear in the redesigned layout.
- Popup `5650` placeholder phone `(916) 555-7890` is swapped to each local site's real phone in its local popup copy (`<site>:5650`).

## Files changed

- `content/local/walnut-creek.json` (new)
- `content/local/san-jose.json` (new)
- `content/local/sacramento.json` (new)
- `lib/localSites.js` (new)
- `lib/content.js` (import + add `local.pages`, `local.parts`, `local.popups`)
- `redirects.mjs` (office-site block only; exclusions built from `content/local/*.json`)
- `docs/local-sites-progress.md` (new)

No locked files or disallowed files were touched. No `.captures/` files were committed.
