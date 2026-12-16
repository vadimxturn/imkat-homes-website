# E2: Proofread of 30 Model Pages & 110 Project Pages (Main and Reno)

> **Review (2026-12-16):** the high findings were checked on the live site and are real: `/models/l-1-model/` and
> `/models/model-b2/` load renders of other plans (A-1, B-2, B-1), `/reno/project/ascolano-adu/` has the title "962 SQFT
> ADU Project in Sacramento" (952 sq ft, Fair Oaks), and Reno pages carry the California footer text and a logo linking
> to `/`. The county list is the shared calculator's (it serves Reno too), so Washoe and the other Nevada counties are
> intended; "Jackson" is a calculator zone, check before changing.

Date checked: `2026-12-16`. Branch: `antigravity/proofread`.
Checked against local dev server (`http://localhost:3012`, `npm run dev`):
- **All 140 rendered pages audited programmatically** (15 main models, 15 Reno models, 57 main projects, 53 Reno projects).
- **8 representative pages visually inspected in Chrome at both `375px` and `1400px`** (`/models/model-a1/`, `/models/model-b2/`, `/models/l-1-model/`, `/reno/models/model-a1/`, `/project/3-story-duplex/`, `/project/462-sqft-adu-project/`, `/project/auburn-adu/`, `/reno/project/3-story-duplex/`), plus console and network checks.
- No forms were submitted. No code or content files were changed.

### Already known — skipped per `HANDOFF.md`
Martinez 750 sq. ft. (1 bed in text, 2 in table), `"Auburn ADU"` (Citrus Heights, 1 bed), Model B2 Sacramento (2 baths in text, 1 in table), Model C2 home (`1,176` vs `1,035` sq. ft.), Model A1 home (`400` vs `462` sq. ft.), U Street (no size).

### Passed checks (no issues)
- **404 network requests:** `0` across all 8 browser-inspected pages (all CSS, fonts, SVGs, JS, and S3 images returned 200/304; no broken `/cms-feed/` calls).
- **Horizontal overflow:** None at `375px` or `1400px` on visually checked pages.
- **Nevada contractor licence rule:** `0` Nevada contractor licence claims found across all 140 pages.
- **Unfilled template tokens / placeholders:** `0` (`{{...}}`, `{...}`, `lorem ipsum`, `TBD`, `XXX`).
- **Phone numbers:** Reno pages show `775-525-9346`; main CA pages show `(916) 702-7802`.
- **Single `<h1>` per page:** Verified on all 140 pages.

---

## Issues Found

| Page | Width | What is wrong | How to see it | Severity |
|---|---|---|---|---|
| `/models/l-1-model/` | Both (375 & 1400) | **Wrong model renders in style selector:** `"Modern"` loads `A-1-Modern-Middle-1-1-1536x864.webp`; network also loads `A-1-Spanish-Middle-1-1-1536x864.webp` and `B-2-Farmhouse-Middle-1536x864.webp` instead of L-1 renders. | Click Classic / Spanish / Modern / Farmhouse buttons or inspect `<img>` `src` in DevTools. | high |
| `/reno/project/ascolano-adu/` | All (data/head) | **Wrong size and city in `<title>`:** Title says `"962 SQFT ADU Project in Sacramento"`, while Project Overview (`Area 952`, `Location Fair Oaks`) and body text (`"modern 952 sq. ft. home in Fair Oaks"`) both say `952` and `Fair Oaks`. | Check `<title>` vs Project Overview on `/reno/project/ascolano-adu/`. | high |
| `/reno/models/*` & `/reno/project/*` (all Reno template pages) | Both (375 & 1400) | **California copy leaking onto Reno pages:** Footer Instagram text says `"construction updates from across California."` and footer marquee repeats `"250+ ADUs Built Across California"` (3x) instead of Nevada/Reno. | Scroll to the footer Instagram CTA and ticker marquee on any Reno model or project page. | high |
| `/models/model-b2/` | Both (375 & 1400) | **Wrong model render loaded:** Classic style variant loads `B-1-Classic-MIddle-1536x864.webp` (B-1 image on B-2 page). | Inspect Classic variant image / network requests on `/models/model-b2/`. | medium |
| `/models/model-a1/`, `/models/model-b2/`, `/models/l-1-model/` (main model cost form) | Both (375 & 1400) | **County dropdown data bug:** `<select name="County">` lists **`"Jackson"`** (a city in Amador County, not a county; `"Amador"` is already listed). It also includes NV counties (`Washoe`, `Carson City`, `Storey`, `Douglas`, `Lyon`) on CA model pages. | Open the `County` dropdown in the `"What Model ... costs to build"` section. | medium |
| `/project/duplex-adu-3/`, `/reno/project/duplex-adu-3/` | All (data) | **Unclear per-unit vs total area:** Details text says `597 sq. ft.` while Project Overview `Area` is `1194` (clarify `"597 sq. ft. per unit, 1,194 sq. ft. total"`). | Compare Project Overview `Area` with `Project details` body text. | medium |
| `/reno/models/*` & `/reno/project/*` | Both (375 & 1400) | **Header/footer link mismatch on Reno site:** Header logo links to `/` (main CA site) instead of `/reno/`. Footer `"Areas We Serve"` links to `/reno/city/` while the header links to `/reno/cities/`. | Inspect header logo `href` and footer `"Areas We Serve"` `href` on `/reno/models/model-a1/` or `/reno/project/3-story-duplex/`. | medium |
| `/reno/models/*` (all 15 Reno model pages) | Both (375 & 1400) | **Sacramento homeowner reviews shown on Reno model pages:** Reused reviews wall includes `"Detached ADU in Sacramento"` and `"new Sacramento subdivision, Crocker…"` on Reno, NV model pages. (Intended reuse, noted for localization awareness.) | Scroll to Testimonials on `/reno/models/model-a1/` and search for `"Sacramento"`. | medium |
| All 8 browser-checked pages | Both (375 & 1400) | **React hydration mismatch console error:** `html className="imk-loaded"` plus Elementor container `className` mismatch logged on every route. | Open DevTools Console on load. | medium |
| `/project/orchard-adu/` | All (data) | **Size mismatch vs referenced model:** Copy says `"detached A2 ADU by IMKAT puts a lot of living into 500 square feet"` and Overview `Area` is `500`, whereas `Model A2` is `494 sq. ft.` (confirm if slightly modified or rounded). | Compare `/project/orchard-adu/` (`500`) with `/models/model-a2-494-sqft-adu-1br-1ba/` (`494`). | low |
| `/models/y-1-model/` | All (data) | **Missing cost estimate box:** Only main model page without the `"About $X to $Y"` cost estimate line. | Open `/models/y-1-model/` and compare with other `/models/*` pages. | low |
| `/models/model-b2/`, `/models/l-1-model/` | Both (375 & 1400) | **Broken pluralization in Model Features:** Renders `"2 Bedroom"`, `"2 Bathroom"`, `"2 Closet"` instead of `"2 Bedrooms"`, `"2 Bathrooms"`, `"2 Closets"`. | Read the `MODEL FEATURES` list below `Floor Plan Overview`. | low |
| `/models/model-a1/` | Both (375 & 1400) | **Missing trailing period** in `Floor Plan Overview`: `"...spacious feel in a compact footprint"` (Reno A1 has the period). | Read `Floor Plan Overview` on `/models/model-a1/`. | low |
| `/project/3-story-duplex/`, `/project/462-sqft-adu-project/`, `/project/auburn-adu/` | Both (375 & 1400) | **Invalid DOM property console warnings:** `srcset` (should be `srcSet`) and `viewbox` (should be `viewBox`). | Open DevTools Console on load. | low |
| All 8 browser-checked pages | Both (375 & 1400) | **Footer copy slips:** CTA reads `"Follow Us on"` (missing `"Instagram"`), main CA footer says `"high-quality Accessory Dwelling Unit."` (missing `"s"`), and Turn Media link has typo `utm_medium=refferal`. | Scroll to footer Instagram CTA and copyright bar. | low |
| 6 projects (12 pages: main + Reno) | All (data) | **Missing thousands comma in `Area`:** `1200` on `/project/3-story-duplex/`, `/project/duplex-adu-4/`, `/project/duplex-adu-5/`, `/project/duplex-adu-6/`, `/project/farmhouse-adu/`; `1198` on `/project/spanish-adu-project/`; `1194` on `/project/duplex-adu-3/`; `1176` on `/project/c2-model-ad/` (same on `/reno/project/*` copies). | Look at Project Overview → `Area` row on each page. | low |
| 16 projects (32 pages: main + Reno) | All (data) | **Missing comma before `CA` in `Location`:** `Sacramento CA` (`624-sqft-adu`, `747-sqft-adu`, `duplex-adu-2`, `duplex-adu-3`, `duplex-adu-4`, `duplex-adu-6`, `larch-adu`, `larch-adu-2`, `model-b1-adu-2`, `montril-adu`, `spanish-adu`), `Pleasant Hill CA` (`749-sqft-adu`), `Davis CA` (`davis-adu-project`), `Penryn CA` (`farmhouse-adu`, `spanish-adu-project`), `Orangevale CA` (`l-shaped-adu`), `Roseville CA` (`office-adu`), `Loomis CA` (`spanish-adu-2`). Same on `/reno/project/*` copies. | Look at Project Overview → `Location` row on each page. | low |
| `/reno/project/3-story-duplex/` (and other CA builds shown on `/reno/project/*`) | Both (375 & 1400) | **Context clarity on Reno portfolio:** Title `"3 Story ADU Duplex Project in Sacramento"` and Overview Location `"Sacramento"` accurately reflect where the home was built, but may confuse Reno visitors unless labeled `"Built in Sacramento, CA"`. | Open `/reno/project/3-story-duplex/` tab title and Project Overview. | low |
| All 140 pages | All (data) | **Breadcrumb self-link** (not a related-card bug): Project pages link their own breadcrumb item to the current URL (`<a href="/project/...">`). Harmless, noted for completeness. | Inspect breadcrumb links above the project H1. | low |

---

## Model Pages — Fact Table Summary (all 30 checked)

All 30 model pages matched between `<title>`, `<h1>`, and top body specs (size, beds, baths), excluding the 3 known skips (`model-a1`, `model-b2`, `model-c2`):
- **1BR:** S1 (`328`), A1 (`462` — known skip), A2 (`494`), A3 (`600`), A4 (`730`), R1 (`780`)
- **2BR:** B2 (`692` — known skip), B3 (`702`), L-1 (`738`), B1 (`748`), R2 (`835`), R3 (`985`)
- **3BR:** C2 (`1,035` — known skip), C1 (`1,185`)
- **4BR / Duplex:** Y-1 (`1,200`) — missing cost estimate box on main site
