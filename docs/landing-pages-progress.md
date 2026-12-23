# Landing pages progress (Task C7)

Branch: `session-c/landing-pages`
Status: **All 4 steps complete (29/29 ad landing pages built + 31 redirects listed in `content/landing/redirects.json`).** Ready for final review and merge by Session B.

## Build & verification summary

- `npm run build`: **PASSED** (Next.js 15.5.29, `836/836` static pages generated, no new warnings; only pre-existing `lib/localSites.js` warnings from restored main-site pages).
- Full automated audit across all **29/29** landing pages: **29/29 PASSED** (exact title, `noindex`, excluded from `/sitemap.xml`, single `<h1>`, zero `imkatconstruction.com` http URLs in `<main>`, header/footer matches live).
- Earlier Step 1–3 checks also passed (`14/14` city pages, `4/4` general canvas pages, `8/8` single pages).
  - Exact title (`ADU Builder in <City>, CA | IMKAT Homes`)
  - `robots` includes `noindex` (`noindex, follow`)
  - Excluded from `/sitemap.xml`
  - Exactly 1 `<h1>` containing the correctly spelled city name
  - All 5 distinct nearby areas rendered
  - Zero `imkatconstruction.com` links or images inside `<main>`
  - Zero leaked `Stockton` references in the other 13 pages
  - Popup `30852` (`#GetaFreeQuoteADU`) rendered **only** on `/adu-sacramento/`
- Previous local `next start` smoke test (starter commit, mock `LEAD_WEBHOOK_URL` on `127.0.0.1`): `/stockton/` 200, `/santa-cruz/` 200, `/sitemap.xml` 200, `POST /api/lead/` → `200 {"ok":true,"forwarded":true}`. Never submitted a form on the live site or Vercel.
- Visual screenshot comparison (375px & 1280px side by side with live): **not yet done in a browser**.

## Step 1 city pages (14/14 built)

All 14 pages share the components of `components/sections/landing/` (their text in `content/landing/shared-blocks.json`; until 2026-12-22 `content/landing/templates/city-lp.html`), `post-31409.css`, `city-lp-inline.css`, header `h959`, footer `f759`, and popup `6531` (`#GetaFreeQuote`). `/adu-sacramento/` additionally includes popup `30852` (`#GetaFreeQuoteADU`) and `post-30852.css`.

| Address | Post ID | City (spelled) | Nearby areas | Form / redirect | Phone | Offers / dates | Notes & open questions |
|---------|---------|----------------|--------------|-----------------|-------|----------------|------------------------|
| `/stockton/` | 31409 | Stockton | Tracy, Lodi, Linden, Manteca, Lathrop | Popup `6531` (`#GetaFreeQuote`), inline success | `(916) 702-7802` | `$1,500/month`, `$125,000`, `$300,000+`; 2016/2020 | Template source; dead popup `30852` remapped to `6531` |
| `/santa-cruz/` | 31390 | Santa Cruz | Scotts Valley, Live Oak, Capitola, Aptos, Rio Del Mar | Popup `6531`, inline success | `(916) 702-7802` | Same | Removed stray `<gwmw>` Grammarly tag; normalized eyebrows |
| `/adu-sacramento/` | 30874 | Sacramento | Elk Grove, Roseville, Folsom, Rocklin, Lincoln | Popup `6531` + Popup `30852` (`#GetaFreeQuoteADU`, extra fields: `bedrooms`, `start_timeline`, `lead_type`, `city`) on 5th CTA button | `(916) 702-7802` | Same | Live title `"Sacramento - Meta - ..."` normalized; **popup `30852` preserved verbatim** with `post-30852.css` |
| `/davis-meta/` | 31050 | Davis | Mace Ranch, Wildhorse, Covell Park, Northstar, Stonegate | Popup `6531`, inline success | `(916) 702-7802` | Same | Dead popup `30852` remapped to `6531` |
| `/fairfield-meta/` | 31017 | Fairfield | Downtown Fairfield, Cordelia, Rancho Solano, Paradise Valley, Paradise Valley North | Popup `6531`, inline success | `(916) 702-7802` | Same | Live title normalized; **flag:** S3 map filename is `Napa-Valley-Service-Area-Map-2-1.png` (confirm visually) |
| `/freemont-lp-v1/` | 31299 | Fremont | Hayward, Union City, Newark, San Lorenzo, Castro Valley | Popup `6531`, inline success | `(916) 702-7802` | Same | Kept misspelled URL `/freemont-lp-v1/`; fixed spelling to **Fremont** in title/description/visible text |
| `/hayward-meta/` | 31044 | Hayward | Castro Valley, San Leandro, Redwood City, San Lorenzo, Union City | Popup `6531`, inline success | `(916) 702-7802` | Same | Live title normalized |
| `/marin-county-lp-v1/` | 31418 | Marin County | Mill Valley, Novato, Sausalito, Fairfax, San Rafael | Popup `6531`, inline success | `(916) 702-7802` | Same | Dead popup `30852` remapped to `6531` |
| `/napa-meta/` | 31010 | Napa | Napa Valley, St. Helena, Yountville, Imola, Union | Popup `6531`, inline success | `(916) 702-7802` | Same | Live title `"Napa ADU Builder"` normalized |
| `/pleasanton-meta/` | 31199 | Pleasanton | San Ramon, Dublin, Livermore, Verona, Springtown | Popup `6531`, inline success | `(916) 702-7802` | Same | Dead popup `30852` remapped to `6531` |
| `/san-jose-lpv12/` | 31206 | San Jose | Gilroy, Milpitas, Campbell, Los Gatos, Mountain View | Popup `6531`, inline success | `(916) 702-7802` | Same | Dead popup `30852` remapped to `6531` |
| `/south-san-fransisco-lp-v1/` | 31381 | South San Francisco | Daly City, Redwood City, Foster City, Pacifica, San Mateo | Popup `6531`, inline success | `(916) 702-7802` | Same | Kept misspelled URL `/south-san-fransisco-lp-v1/`; fixed spelling to **South San Francisco**; **flag:** S3 map filename is `Davis-Peninsula-Service-Area-Map.png` (confirm visually) |
| `/vacaville-lp-v1/` | 31248 | Vacaville | Fairfield, Dixon, Elmira, Cordelia, Green Valley | Popup `6531`, inline success | `(916) 702-7802` | Same | Fixed nearby typo `"Fairifeld"` → `"Fairfield"` |
| `/vallejo-meta/` | 30994 | Vallejo | Central Vallejo, Glen Cove, Hiddenbrooke, Northgate, Mare Island | Popup `6531`, inline success | `(916) 702-7802` | Same | Live title normalized; trimmed trailing period on `"Central Vallejo."` |

## Step 2 general canvas pages (4/4 built)

All 4 pages use Elementor Canvas layout (**no site header or footer**), achieved by passing `header: 'empty'`, `footer: 'empty'` with `parts: { empty: ' ' }` (single space so `WpPage.jsx` does not fall back to `h959`/`f759`). Each carries popup `6531` (`#GetaFreeQuote`) and its own `post-<id>.css` plus `widget-off-canvas.min.css`.

| Address | Post ID | Title (normalized) | `<h1>` | Phone fixed | Notes & open questions |
|---------|---------|--------------------|--------|-------------|------------------------|
| `/general-landing/` | 8248 | ADU Builder in Sacramento, CA \| IMKAT Homes | `Build A 2nd Home (ADU) On Your Property` (promoted from first `<h2>`) | `tel:9167027802` (clean) | Live title `"Sac General Landing - ..."` normalized; home logo link `https://imkatconstruction.com` → `/` |
| `/bay-general-landing/` | 26725 | ADU Builder in the Bay Area, CA \| IMKAT Homes | `Build A 2nd Home (ADU) On Your Property` (promoted from first `<h2>`) | **Fixed** `tel:415-233-4961` → `tel:9167027802` (anchor showed `(916) 702-7802`) | Flag `(415) 233-4961` for owner in case intentional |
| `/walnut-creek-general-landing/` | 26884 | ADU Builder in Walnut Creek, CA \| IMKAT Homes | `Build A 2nd Home (ADU) On Your Property` (promoted from first `<h2>`) | **Fixed** `916-20702-7802` / `tel:916-20702-7802` / `tel:(916)%20702-7802` → `(916) 702-7802` / `tel:9167027802` | Live title normalized |
| `/san-jose-general-landing/` | 26879 | ADU Builder in San Jose, CA \| IMKAT Homes | `About Imkat Homes` (as captured) | **Fixed** `916-20702-7802` / `tel:916-20702-7802` / `tel:(916)%20702-7802` → `(916) 702-7802` / `tel:9167027802` | Live title normalized; hero heading is `<h2>` while `About Imkat Homes` is `<h1>` (kept as captured) |

Note: each general page is ~1.8–1.9 MB on disk because of inline `<svg>` illustrations carried over from the live capture (`122–278` inline SVGs per page).

## Step 3 single landing pages (8/8 built)

| Address | Post ID | Shell | Form / popup | Phone | Notes & special items |
|---------|---------|-------|--------------|-------|-----------------------|
| `/investment-landing/` | 8525 | Canvas | Popup `6531` | `tel:9167027802` | First `<h2>` promoted to `<h1>` |
| `/seminar-landing-page/` | 1817 | Canvas | Inline form (`New Form`: `name`, `email`, `message`, `field_605f62e`, `field_85ac481`, `field_d2cf403`, `turnx_vid`) | Fixed `tel:(916)%20702-7802` → `tel:9167027802` | First `<h2>` promoted to `<h1>`; no popup on live page |
| `/landing-new/` | 25988 | Canvas | Popup `26482` (`Organic` + `plans_drawn`) | None | Has `<video>` element preserved; popup `26482` extracted with `post-26482.css`; offer **"Win $30K"** flagged to confirm if still active |
| `/google-ads-lp-bay-area/` | 25970 | Canvas | Inline `Organic` + Popup `6531` | Fixed `tel:%20(916)%20702-7802` → `tel:9167027802` | Replaced 3 dead 404 WordPress favicon/icon URLs (`IMKAT-Favicon.webp`, `IMKAT-Favicon-1.webp`, `ICON-IMKAT-scaled.png`) with S3 `imkat-logo.png` |
| `/adu-sacramento-landing-page-2/` | 25887 | Canvas | Inline `Organic` + Popup `6531` | Fixed `tel:%20(916)%20702-7802` → `tel:9167027802` | Same 3 dead 404 favicon URLs replaced with S3 `imkat-logo.png` |
| `/adu-builder-sacramento-google/` | 25937 | Canvas | Popup `6531` | **`tel:415-592-6960`** (kept; **owner to confirm**) | First `<h2>` promoted to `<h1>` |
| `/bay-area-fb/` | 25521 | Canvas | Popup `6531` | **`tel:415-592-6960`** (kept; **owner to confirm**) | First `<h2>` promoted to `<h1>` |
| `/solar-promo/` | 25974 | Header `h88` + Footer `f759` | Popups `6531`, `128` | **`tel:916-249-2831`** (kept; **owner to confirm**) | Free Solar promo — confirm if offer is still active |

## Step 4 thank-you pages (3/3 built)

All 3 pages use header `h959`, footer `f759`, popups `6531` + `128`, existing `post-1442.css`, and their own `post-<id>.css`. First `<h2>` promoted to `<h1>` on each.

| Address | Post ID | Title | `<h1>` | Notes |
|---------|---------|-------|--------|-------|
| `/thank-you/` | 5386 | Thank You \| IMKAT Homes | `Thank You for Reaching Out to IMKAT Homes` | `tel:916-702-7802` → `tel:9167027802` |
| `/finance-thank-you/` | 7318 | Thank You \| IMKAT Homes | `Thank You for Reaching Out to IMKAT Homes` | `tel:916-702-7802` → `tel:9167027802` |
| `/event-thank-you/` | 1008 | You’re All Set for the Event \| IMKAT Homes | `You’re All Set for the Event` | `tel:916-702-7802` → `tel:9167027802` |

## Redirects list (`content/landing/redirects.json`)

31 entries ready for Session B to connect in `redirects.mjs`:
- `/general-landing-old/` → `/general-landing/`
- `/investment-landing-old/` → `/investment-landing/`
- `/reno/<slug>/` → `/<slug>/` for all **29** landing pages (Steps 1–4)

## Tracking IDs & scripts removed (not added)

- Google Tag Manager: `GTM-MLXFTQMZ`
- Google Ads: `AW-10801221166`
- Meta Pixel: `1514673965980853`
- Trustindex reviews widget: `https://cdn.trustindex.io/loader.js?53c342141def348289063425b89`

## Findings in files we did not touch

1. **`public/wp/js/app.js` (lines 661–690):**
   - Does not populate `utm_*`, `gclid`, or `fbclid` from `location.search` into hidden form inputs.
   - Shows inline success instead of redirecting to `/thank-you/`.
   - Error message shows `(916) 347-5679` instead of `(916) 702-7802`.
2. **`redirects.mjs`:** not edited; redirect list maintained in `content/landing/redirects.json`.

## Open items for owner / Session B

- Connect the 31 entries in `content/landing/redirects.json` inside `redirects.mjs`.
- Decide on `public/wp/js/app.js` lead-form updates (UTM/`gclid`/`fbclid` capture, `/thank-you/` redirect after submit, error phone number `(916) 347-5679` → `(916) 702-7802`).
- Confirm special phone numbers (`(415) 592-6960`, `(916) 249-2831`, and `(415) 233-4961` found on live `bay-general-landing`), offers (`Win $30K`, `Free Solar`), and S3 map filenames (`fairfield-meta`, `south-san-fransisco-lp-v1`).
- Browser visual comparison at `375px` and `1280px` against the live site before cutover.
