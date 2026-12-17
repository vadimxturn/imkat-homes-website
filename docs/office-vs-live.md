# E9: Office Pages vs Live Check

Date checked: `2026-12-17`. Branch: `antigravity/office-vs-live`.
Checked all **46 office pages** (`content/local/pages/index.json`: 17 Bay Area, 4 Sacramento, 14 San Jose, 11 Walnut Creek) against `https://imkatconstruction.com` using production HTML (`npm run build` + `npx next start -p 3016`).
*Note: Visual browser inspection at `375px` and `1280px` could not be run because Chrome remote debugging (`DevToolsActivePort`) was unavailable; all 46 pages were verified via rendered production SSR HTML comparison (headings, section order, images, buttons, `tel:` links).*

---

## The 1 Office Page That Does Not Match Yet

- **`/walnut-creek/about-us/`** — Live shows `250+ ADUs Completed. Rated 4.9 on Google.`; our copy shows `250+ ADUs Completed. Rated 4.8 on Google.` (also tracked in `qa/live-sections-known.json`).

---

## Page-by-Page Differences

| Page | Width | Live shows | We show | How bad it is |
|---|---|---|---|---|
| `/walnut-creek/about-us/` | All (SSR) | `H2: 250+ ADUs Completed. Rated 4.9 on Google.` | `H2: 250+ ADUs Completed. Rated 4.8 on Google.` (all other sections, headings, images, buttons, and `(925) 940-3904` match live) | **low** |
| `/sacramento/` | All (SSR) | `H2: Over 200 ADUs Built for Families Like Yours` | `H2: Over 250 ADUs Built for Families Like Yours` (normalized `200`/`250` → `N` in `live-check.py`; all other sections, images, buttons, and `(916) 702-7802` match live) | **low** |
| `/bay-area/contact-us/` | All (SSR) | `H3: (916) 702-7802` | `H3: (415) 233-4961` (intentional office phone kept per F2; all other sections, images, and buttons match live) | ok (intentional) |
| `/san-jose/contact-us/` | All (SSR) | `H3: (916) 702-7802` | `H3: (669) 348-3233` (intentional office phone kept per F2; all other sections, images, and buttons match live) | ok (intentional) |
| All other 42 office pages (`/bay-area/*` except `contact-us`, `/sacramento/about-us/`, `/sacramento/adu-process/`, `/sacramento/open-event/`, `/san-jose/*` except `contact-us`, `/walnut-creek/*` except `about-us`) | All (SSR) | — | **same as live** — identical HTTP `200`, headings in order, content image count, CTA button count, and `tel:` phone links | ok |
