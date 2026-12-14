# Reno blog progress (Task C8)

Branch: `session-c/reno-blog`
Status: **Step 1 complete (3/20 articles built). Stopping here for review before writing Step 2 (9 articles) and Step 3 (8 articles).**

## Build & verification summary

- `npm run build`: **PASSED** (Next.js 15.5.29, `868/868` static pages generated, **zero errors and zero warnings**).
- Live `next start` + automated audit across all 3 Step 1 articles: **3/3 PASSED**:
  - `OK=True | HTTP 200 | /reno/adu-rules-reno-sparks-washoe-county/ | h1=1 | title=39c | desc=148c | noindex=True | in_sitemap=False | banned=[]`
  - `OK=True | HTTP 200 | /reno/adu-cost-reno/ | h1=1 | title=34c | desc=148c | noindex=True | in_sitemap=False | banned=[]`
  - `OK=True | HTTP 200 | /reno/adu-permit-process-reno/ | h1=1 | title=37c | desc=152c | noindex=True | in_sitemap=False | banned=[]`
- Banned-term check inside `<main>` (case-insensitive): `California`, `Sacramento`, `Bay Area`, `Title 24`, `CSLB`, `CalHFA`, `JADU`, `AB `, `SB `, `Nevada license`, `Nevada licence`, `licensed in Nevada` → **0 hits on all 3 pages**.
- Also caught and replaced two Sacramento CTA lines in the shared frame (`"for Sacramento homeowners."` and `"Licensed & insured Sacramento ADU builders"` → `"Design, engineering, permits & construction"`, avoiding any unconfirmed Nevada license claim) and replaced the Sacramento related-posts container (`data-id="503a512"`) with Reno page links.
- Browser visual check at `375px` and `1280px`: **not yet done** — please review visually before approving (`"approved": false` keeps all 3 `noindex` and out of `/sitemap.xml`).
- No forms were submitted on the live site or Vercel.

## Step 1 articles (3/3 built)

| Address | Title (chars) | Desc (chars) | Words | Checks done | Open questions for owner |
|---------|---------------|--------------|-------|-------------|--------------------------|
| `/reno/adu-rules-reno-sparks-washoe-county/` | `ADU Rules: Reno, Sparks & Washoe County` (39) | 148 | ~1,204 | HTTP 200, 1 `<h1>`, `noindex`, excluded from sitemap, 0 banned terms, official Reno + Washoe PDFs opened directly (`docs/reno-blog-sources.md`) | (1) Live Municode text for Sparks SMC `20.03.003` could not be opened directly here, so Sparks lot-size/setback/height/size rows say "Confirm with Sparks Planning" — verify if you want exact numbers added. (2) Washoe County's April 2, 2024 checklist has a typo repeating "HDR" instead of "LDR" on line 3.b — confirm LDR cap with Washoe County Planning. (3) Confirm Nevada contractor's license wording before publishing. |
| `/reno/adu-cost-reno/` | `How Much Does an ADU Cost in Reno?` (34) | 148 | ~881 | HTTP 200, 1 `<h1>`, `noindex`, excluded from sitemap, 0 banned terms, official Reno ADU Guide + FY 26/27 Sewer Connection PDFs opened directly | (1) Confirm the `$125,000–$300,000` range already published on `/reno/cities/reno-adu-builder/` is still current for Reno. (2) Note FY 26/27 sewer connection rates (`$13,115` TMWRF / `$15,946` Lawton-Verdi / `$13,010` RSWRF) are higher than the `10/13/25` ADU Guide range (`$8,744–$13,235`); both are presented clearly. |
| `/reno/adu-permit-process-reno/` | `Reno ADU Permit Process: Step by Step` (37) | 152 | ~955 | HTTP 200, 1 `<h1>`, `noindex`, excluded from sitemap, 0 banned terms, official Reno Building Permits page + ADU Guide + OneNV opened directly | Confirm whether you want to publish a target plan-review turnaround estimate after checking Reno's current average cycle time (not stated in the opened PDFs). |

## Files changed (all within brief)

- `content/extra/reno-posts.json` (data, `"approved": false`, sections, FAQ)
- `content/extra/reno-posts/adu-rules-reno-sparks-washoe-county.html`
- `content/extra/reno-posts/adu-cost-reno.html`
- `content/extra/reno-posts/adu-permit-process-reno.html`
- `lib/renoPosts.js` (renders from `/reno/adu-construction-contract-checklist/` frame, swaps badge/date/H1/photo/nav/body/related/CTA/FAQ + Article & FAQ JSON-LD)
- `lib/content.js` (only import + adding `buildRenoPosts(captured)` to `rebuilt`)
- `docs/reno-blog-sources.md` (every official source, quote, URL, and date opened)
- `docs/reno-blog-progress.md` (this report)

## Note for Session B: connecting to `/reno/blog/`

Per the brief, these posts are **not** added to the `/reno/blog/` listing yet. When the owner approves an article:
1. Flip `"approved": true` in `content/extra/reno-posts.json` (switches `robots` to `index, follow` and adds it to `/sitemap.xml`).
2. Add its card to the `/reno/blog/` listing (e.g. from `content/extra/reno-posts.json` filtered by `approved === true`), and decide which old California-copy Reno posts should redirect to the new Nevada ones.
