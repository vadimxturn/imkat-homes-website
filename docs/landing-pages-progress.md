# Landing pages progress (Task C7)

Branch: `session-c/landing-pages`
Status: **Step 1 starter pages built (`/stockton/` and `/santa-cruz/`). Stopping here for review before building the remaining 12 city pages and Steps 2–4.**

## Build & verification summary

- `npm run build`: **PASSED** (Next.js 15.5.29, 809/809 static pages generated, no new warnings; only pre-existing `lib/localSites.js` warnings from restored main-site pages).
- Local `next start` smoke test (with mock `LEAD_WEBHOOK_URL` on `127.0.0.1`):
  - `GET /stockton/` → `200` (910,010 bytes)
  - `GET /santa-cruz/` → `200` (910,018 bytes)
  - `GET /sitemap.xml` → `200` (neither `/stockton/` nor `/santa-cruz/` appears)
  - `GET /wp/landing/css/post-31409.css` → `200` (235,083 bytes)
  - `GET /wp/landing/css/city-lp-inline.css` → `200` (2,052 bytes)
  - `POST /api/lead/` → `200 {"ok":true,"forwarded":true}` (mock webhook received JSON payload cleanly; never submitted on live site or Vercel).
- Visual screenshot check (375px & 1280px side by side with live): **not yet done** — deferred to browser review before rolling out the remaining 12 city pages.

## Pages built

| Address | Template / IDs | Checks done | Form fields (popup `6531` `#GetaFreeQuote`) | Where form goes | Phone | Offers / dates | Open questions |
|---------|----------------|-------------|---------------------------------------------|-----------------|-------|----------------|----------------|
| `/stockton/` | `city-lp.html` (from Stockton capture, `post-31409`) | HTTP 200, 1 `<h1>` ("Your Trusted ADU Builder in Stockton"), exact title, `noindex, follow`, excluded from `/sitemap.xml`, no `Santa Cruz` in `<main>`, all 5 nearby cities (`Tracy`, `Lodi`, `Linden`, `Manteca`, `Lathrop`), 0 `imkatconstruction.com` links/images in `<main>`, all 13 CSS files exist locally | `detached_radio`, `square_data`, `adu_project`, `projectggs`, `nameggs`, `lastname`, `emailggs`, `phoneggs`, `field_78d9cc9`, `utm_source`, `utm_campaign`, `utm_content`, `field_45170bd`, `utm_keyword`, `page_url`, `gclid`, `lead_journey`, `franchise_name`, `first_touch_source`, `last_touch_source`, `turnx_vid` | Currently inline success in `app.js` (no redirect) | `(916) 702-7802` (`tel:916-702-7802` / `tel:9167027802` in header/footer) | `$1,500/month`, `$125,000`, `$300,000+`; years `2016`, `2020` | Dead popup ref `30852` remapped to `6531`; Trustindex widget script stripped (see below) |
| `/santa-cruz/` | `city-lp.html` (data from Santa Cruz capture, `post-31390`) | HTTP 200, 1 `<h1>` ("Your Trusted ADU Builder in Santa Cruz"), exact title, `noindex, follow`, excluded from `/sitemap.xml`, no `Stockton` in `<main>`, all 5 nearby cities (`Scotts Valley`, `Live Oak`, `Capitola`, `Aptos`, `Rio Del Mar`), 0 `imkatconstruction.com` links/images in `<main>`, all 13 CSS files exist locally | Same as `/stockton/` (popup `6531`) | Currently inline success in `app.js` (no redirect) | `(916) 702-7802` (`tel:916-702-7802` / `tel:9167027802` in header/footer) | `$1,500/month`, `$125,000`, `$300,000+`; years `2016`, `2020` | Uses Stockton's `post-31409.css` (adds mobile eyebrow `order:1` rules) and clean eyebrows (`ADU MODELS`, `PROJECTS`, `REVIEWS`); removes stray `<gwmw>` Grammarly tag from Santa Cruz capture |

## Files changed (all within brief)

- `content/landing/templates/city-lp.html` (shared city landing template extracted from `.captures/landing/stockton.html`)
- `content/landing/city-pages.json` (data for `/stockton/` and `/santa-cruz/`)
- `content/landing/redirects.json` (redirect list for `general-landing-old`, `investment-landing-old`, `/reno/stockton/`, `/reno/santa-cruz/`; `redirects.mjs` untouched)
- `lib/landingPages.js` (loader)
- `lib/content.js` (only import + adding `landing` to `rebuilt`)
- `public/wp/landing/css/` (`post-31409.css`, `city-lp-inline.css`, `widget-spacer.min.css`, `widget-divider.min.css`, `custom-widget-accordion.min.css`)
- `docs/landing-pages-progress.md` (this report)

## Tracking IDs & scripts removed (not added)

Found in both `.captures/landing/stockton.html` and `.captures/landing/santa-cruz.html`:
- Google Tag Manager: `GTM-MLXFTQMZ`
- Google Ads: `AW-10801221166`
- Meta Pixel: `1514673965980853`
- Trustindex reviews widget (inside Testimonials section): `https://cdn.trustindex.io/loader.js?53c342141def348289063425b89` — stripped with all other `<script>` tags. Decide whether to lazy-load it via `app.js` (like the footer Instagram feed) or replace with static review cards.

## Findings in files we did not touch

1. **`public/wp/js/app.js` lead form handler (lines 661–690):**
   - Sends `{ form, page: location.href, ...formFields }` to `/api/lead/` and strips `post_id`, `form_id`, `referer_title`, `queried_id`, `referrer`.
   - Does **not** populate `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_keyword`, `gclid`, or `fbclid` from `location.search` into the form payload (hidden inputs send empty unless filled by JS).
   - Does **not** redirect to `/thank-you/` (or any per-form redirect target) after submission; it renders an inline success message instead.
   - Error message reads `"An error occurred. Please call (916) 347-5679."`, which does not match the `(916) 702-7802` phone number shown on `/stockton/` and `/santa-cruz/`.
2. **Dead popup ID `30852` in live captures:**
   - The "Get my free estimate" button on both captures triggers `popup:open` for ID `30852`, which does not exist in either capture's HTML or in `content/wp/shell.json`. Remapped to `6531` (the "Get a Free Quote" popup that IS present) inside `city-lp.html`.
3. **Header/footer/popups (`content/wp/shell.json`):**
   - Both pages reuse existing `h959`, `f759`, and popups `6531` + `128`.
4. **Redirects (`redirects.mjs`):**
   - Not edited; starter entries placed in `content/landing/redirects.json` for Session B to wire up.

## Next (after review)

- Verify `/stockton/` and `/santa-cruz/` visually at 375px and 1280px side by side with the live site.
- Build the remaining 12 city landing pages from `city-lp.html` + `city-pages.json` (checking `adu-sacramento` line by line for its two extra forms), then Steps 2–4.
