# Local sites progress (Task C5 — Steps 1, 2 & 3 complete)

Branch: `session-c/local-sites`
Status: **All 3 steps complete (55 pages built: 24 Walnut Creek, 26 San Jose, 5 Sacramento). Stopped for review.**

## Build & verification

- `npm run build`: **Passed** (`801/801` static pages, **zero warnings** from `lib/localSites.js`).
- Automated HTML audit across all `55` built local pages: **0 issues** — single `<h1>`, own title/description/canonical, right phone number & `tel:` link (including local shell parts `h88`/`h959`/`f759` and popups `128`/`4691`/`5650`/`6531`/`7764`/`29966`), no `imkatconstruction.com` body hrefs, no `"Subline"` / `"CTA:"` / `".A full-service"` notes, `HomeAndConstructionBusiness` schema (`address` only on Sacramento), and `FAQPage` JSON-LD matching visible FAQ questions where present.
- Redirect rules (`redirects.mjs`): `51` rules total, max source length `1,437` characters (under the `4,096` limit). Exclusions generated from `content/local/*.json` with optional trailing slash (`/?$`) and both raw + URL-encoded forms for the Cyrillic `с` in `garage-conversion-cost-сalifornia`. Unbuilt paths redirect to the main site with `permanent: false` (`307`).
- Removed one stale mapping key (`"See All Projects"`) from `/sacramento/about-us/` that no longer matched main `about-us.html` after merging newer commits.
- Visual / live browser check at `375px` and `1280px`: not run in this environment; recommend checking on `npm run start` during review.

## Pages built (Step 1)

| Address | Copy source | Checks done | Open questions / notes |
|---------|-------------|-------------|------------------------|
| `/walnut-creek/` | `.captures/walnut-creek/home.html` | Single `<h1>`, own title/description/canonical, phone `(925) 940-3904` (`tel:9259403904`) in shell & popups, no `address` in `HomeAndConstructionBusiness` schema, `9/9` FAQ items match `FAQPage` JSON-LD, cost calculator defaults to `Contra Costa`, `12` local cities, no `imkatconstruction.com` body links, no `Subline`/`CTA:`/`.A full-service` | **Offer:** `$5,000` off limited-time discount kept — confirm still active. **Facts:** Hero shows `68 Reviews` (main shows `100+`, reviews widget header shows `110 Google reviews`); Projects heading shows `250+ ADUs` (main shows `Over 200`). **City without main page:** `Diablo` rendered as a non-link chip. **Rules to verify against city page:** `1,000 sq. ft.` cap (2+ bed), `850 sq. ft.` (studio/1-bed on lots `< 15,000 sq. ft.`), `950 sq. ft.` (`20,000+ sq. ft.`), `16 ft.` / `18 ft.` detached height, `25 ft.` attached height, `4 ft.` setbacks, parking exemptions, `"750 sq. ft. or less"` impact-fee rule kept per Gov. Code `66311.5(c)(1)`. |
| `/san-jose/` | `.captures/san-jose/home.html` | Single `<h1>`, own title/description/canonical, phone `(669) 348-3233` (`tel:6693483233`) in shell & popups, no `address` in `HomeAndConstructionBusiness` schema, `9/9` FAQ items match `FAQPage` JSON-LD, cost calculator defaults to `Santa Clara`, `22` local cities, no `imkatconstruction.com` body links | **Offer:** `"sign this quarter take $5,000 off"` kept — confirm still active. **Facts:** Hero shows `68 Reviews` vs `100+`/`110`; Projects heading shows `250+ ADUs`. **Cities without main page (9):** `Alum Rock`, `Burbank`, `East Foothills`, `Fruitdale`, `Lexington Hills`, `Los Altos Hills`, `Monte Sereno`, `San Martin`, `Stanford` rendered as non-link chips (`Saratoga` links to `/cities/saratoga/`). **Rules/pricing to verify:** `$350–$650/sq ft` (`$450–$550` typical), `$2,770/mo` 1-bed rent, 4–5 month permitting median, AB 1033 status. |
| `/sacramento/` | `.captures/sacramento/home.html` | Single `<h1>`, own title/description/canonical, phone `(916) 702-7802` (`tel:9167027802`) in shell & popups, `HomeAndConstructionBusiness` schema includes real office address `1300 National Dr #120, Sacramento, CA 95834`, `9/9` FAQ items match `FAQPage` JSON-LD, cost calculator defaults to `Sacramento`, `70` local cities, no `imkatconstruction.com` body links | **Offer:** `$5,000` off limited-time discount kept — confirm still active. **Facts:** Hero shows `68 Reviews` vs `100+`/`110`; Projects heading shows `Over 200 ADUs`. **City without main page:** `Parkway` rendered as a non-link chip (`Rocklin` links to `/cities/rocklin/`). |

## Pages built (Step 2 — service pages)

| Address | Copy source | Checks done | Open questions / notes |
|---------|-------------|-------------|------------------------|
| `/walnut-creek/adu-process/` | `.captures/walnut-creek/adu-process.html` | 22 swaps, 6 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/detached-adu/` | `.captures/walnut-creek/detached-adu.html` | 45 swaps, 6 FAQs match JSON-LD, HTML audit passed | Capture `<title>` says `"Walnut Creek Home Extensions & Attached ADUs | Imkat Homes"` — kept from capture; owner may want it updated to match detached ADU copy |
| `/walnut-creek/adu-finance/` | `.captures/walnut-creek/adu-finance.html` | 43 swaps, 5 FAQs match JSON-LD, HTML audit passed | Verify lender/rate terms if applicable |
| `/walnut-creek/adu-retirement/` | `.captures/walnut-creek/adu-retirement.html` | 28 swaps, 5 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/adus-for-investors/` | `.captures/walnut-creek/adus-for-investors.html` | 36 swaps, 5 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/tiny-home-builder/` | `.captures/walnut-creek/tiny-home-builder.html` | 54 swaps, HTML audit passed | Main page has no FAQ section |
| `/walnut-creek/permits/` | `.captures/walnut-creek/permits.html` | 33 swaps, 5 FAQs match JSON-LD, HTML audit passed | Verify city permit timelines/fees |
| `/walnut-creek/pre-construction/` | `.captures/walnut-creek/pre-construction.html` | 18 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/engineering/` | `.captures/walnut-creek/engineering.html` | 25 swaps, 4 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/adu-design/` | `.captures/walnut-creek/adu-design.html` | 18 swaps, 6 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/garage-conversion-cost-сalifornia/` | `.captures/walnut-creek/garage-conversion-cost-california.html` | 22 swaps, Cyrillic `с` kept in URL, HTML audit passed | Main page has no FAQ section; verify cost numbers |
| `/walnut-creek/faq/` | `.captures/walnut-creek/faq.html` | 2 swaps, 20 FAQs match JSON-LD, HTML audit passed | Converted Elementor `e-n-accordion` to `imk-faq__list` |
| `/san-jose/adu-process/` | `.captures/san-jose/adu-process.html` | 20 swaps, 6 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/detached-adu/` | `.captures/san-jose/detached-adu.html` | 47 swaps, 6 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/adu-finance/` | `.captures/san-jose/adu-finance.html` | 64 swaps, 5 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/adu-retirement/` | `.captures/san-jose/adu-retirement.html` | 16 swaps, 6 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/adus-for-investors/` | `.captures/san-jose/adus-for-investors.html` | 43 swaps, 5 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/tiny-home-builder/` | `.captures/san-jose/tiny-home-builder.html` | 62 swaps, HTML audit passed | Main page has no FAQ section |
| `/san-jose/permits/` | `.captures/san-jose/permits.html` | 29 swaps, 6 FAQs match JSON-LD, HTML audit passed | Verify city permit timelines/fees |
| `/san-jose/pre-construction/` | `.captures/san-jose/pre-construction.html` | 25 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/engineering/` | `.captures/san-jose/engineering.html` | 34 swaps, 4 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/adu-design/` | `.captures/san-jose/adu-design.html` | 25 swaps, 6 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/garage-conversion-cost-сalifornia/` | `.captures/san-jose/garage-conversion-cost-california.html` | 25 swaps, Cyrillic `с` kept in URL, HTML audit passed | Main page has no FAQ section; verify cost numbers |
| `/san-jose/faq/` | `.captures/san-jose/faq.html` | 1 swap, 20 FAQs match JSON-LD, HTML audit passed | Converted Elementor `e-n-accordion` to `imk-faq__list` |
| `/sacramento/about-us/` | `.captures/sacramento/about-us.html` | 8 swaps, 3 FAQs match JSON-LD, HTML audit passed | Real office address included in schema |
| `/sacramento/adu-process/` | `.captures/sacramento/adu-process.html` | 19 swaps, 6 FAQs match JSON-LD, HTML audit passed | Real office address included in schema |
| `/sacramento/open-event/` | `.captures/sacramento/open-event.html` | 27 swaps, 4 FAQs match JSON-LD, HTML audit passed | Real office address included in schema |

## Pages built (Step 3 — remaining pages)

| Address | Copy source | Checks done | Open questions / notes |
|---------|-------------|-------------|------------------------|
| `/walnut-creek/about-us/` | `.captures/walnut-creek/about-us.html` | 17 swaps, 4 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/adu-models/` | `.captures/walnut-creek/adu-models.html` | 3 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/1-bedroom-adu-model/` | `.captures/walnut-creek/1-bedroom-adu-model.html` | 6 swaps, HTML audit passed | Main page has no FAQ section |
| `/walnut-creek/2-bedroom-adu-models/` | `.captures/walnut-creek/2-bedroom-adu-models.html` | 70 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/3-bedroom-adu-models/` | `.captures/walnut-creek/3-bedroom-adu-models.html` | 22 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/duplex-adu-models/` | `.captures/walnut-creek/duplex-adu-models.html` | 20 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/adu-projects/` | `.captures/walnut-creek/adu-projects.html` | 14 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/interior/` | `.captures/walnut-creek/interior.html` | 4 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/customize-adu/` | `.captures/walnut-creek/customize-adu.html` | 6 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/open-event/` | `.captures/walnut-creek/open-event.html` | 27 swaps, 4 FAQs match JSON-LD, HTML audit passed | — |
| `/walnut-creek/cities/` | `.captures/walnut-creek/cities.html` | 16 swaps, HTML audit passed | City cards link to main `/cities/<slug>/` |
| `/san-jose/about-us/` | `.captures/san-jose/about-us.html` | 17 swaps, 3 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/adu-models/` | `.captures/san-jose/adu-models.html` | 2 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/1-bedroom-adu-model/` | `.captures/san-jose/1-bedroom-adu-model.html` | 30 swaps, HTML audit passed | Main page has no FAQ section |
| `/san-jose/2-bedroom-adu-models/` | `.captures/san-jose/2-bedroom-adu-models.html` | 59 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/3-bedroom-adu-models/` | `.captures/san-jose/3-bedroom-adu-models.html` | 34 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/duplex-adu-models/` | `.captures/san-jose/duplex-adu-models.html` | 29 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/adu-projects/` | `.captures/san-jose/adu-projects.html` | 8 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/interior/` | `.captures/san-jose/interior.html` | 2 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/customize-adu/` | `.captures/san-jose/customize-adu.html` | 6 swaps, 9 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/open-event/` | `.captures/san-jose/open-event.html` | 19 swaps, 4 FAQs match JSON-LD, HTML audit passed | — |
| `/san-jose/cities/` | `.captures/san-jose/cities.html` | 12 swaps, HTML audit passed | City cards link to main `/cities/<slug>/` |
| `/san-jose/contact-us/` | `.captures/san-jose/contact-us.html` | 4 swaps, 9 FAQs match JSON-LD, HTML audit passed | No street address in schema |
| `/san-jose/refer-a-client/` | `.captures/san-jose/refer-a-client.html` | 26 swaps, 5 FAQs match JSON-LD, HTML audit passed | Local popup `4691` phone replaced |
| `/sacramento/cities/` | `.captures/sacramento/cities.html` | 43 swaps, HTML audit passed | City cards link to main `/cities/<slug>/`; real office address in schema |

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
