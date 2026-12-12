# Landing pages progress (Task C7)

Branch: `session-c/landing-pages`
Status: **Step 1 complete (all 14 city landing pages built).** Ready for review before starting Step 2 (`general-landing`, `bay-general-landing`, `walnut-creek-general-landing`, `san-jose-general-landing`).

## Build & verification summary

- `npm run build`: **PASSED** (Next.js 15.5.29, `821/821` static pages generated — +12 from starter commit, no new warnings; only pre-existing `lib/localSites.js` warnings from restored main-site pages).
- Automated audit across all 14 built pages in `.next/server/app/`: **14/14 PASSED**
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

All 14 pages share `content/landing/templates/city-lp.html`, `post-31409.css`, `city-lp-inline.css`, header `h959`, footer `f759`, and popup `6531` (`#GetaFreeQuote`). `/adu-sacramento/` additionally includes popup `30852` (`#GetaFreeQuoteADU`) and `post-30852.css`.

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

## Redirects list (`content/landing/redirects.json`)

16 entries ready for Session B to connect in `redirects.mjs`:
- `/general-landing-old/` → `/general-landing/`
- `/investment-landing-old/` → `/investment-landing/`
- `/reno/<slug>/` → `/<slug>/` for all 14 Step 1 city pages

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

## Next (Step 2)

- Build the 4 general landing pages (`general-landing`, `bay-general-landing`, `walnut-creek-general-landing`, `san-jose-general-landing`) from one shared template.
