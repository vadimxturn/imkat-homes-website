# Phone-Width Check (375px) — Task C2

Checked on `http://localhost:3002` at `375×812` (`deviceScaleFactor: 2`, mobile touch emulation) on branch `session-c/photos-phone`.

- **No forms were submitted.**
- **No code or content fixes were made.**
- The black circular `(N)` badge at the bottom-left corner of dev-server screenshots is the Next.js development indicator and is not counted as a site issue.
- No page had real document-level horizontal overflow (`document.documentElement.scrollWidth === 375` on all 35 checked pages). The only element reporting `left < 0` on every page is the accessible `.skip-link.screen-reader-text` link (`left: -10000px`), which is intentional.

## Interactive Checks

| Control | Page | Result |
|---------|------|--------|
| Project image gallery slider (`.slick-next`) | `/project/3-story-duplex/` | Works — active slide advances (`DJI_0073-1024x575.jpg` → `DJI_0055-1024x575.jpg`). |
| Blog category filter tabs (`Cost`) | `/blog/` | Works — clicked tab receives `.active`. |
| Mobile hamburger menu button | `/`, `/reno/` | Note: the header menu button is a custom Elementor toggle without standard `.menu-toggle` / `.hamburger` / `aria-label*="menu"` markup or `<button>` element (checked visually in screenshots — renders as a circular two-line icon). |
| Model filter tabs | `/adu-models/` | Clicking triggers navigation/filter handling (tabs are visually cut off on the right inside a horizontal scroll container). |

## Issues Found

| Page | Severity | What is wrong | How to see it |
|------|----------|---------------|---------------|
| `/reno/cities/reno-adu-builder/` | high | Hero image fails to load and renders as a large solid grey rectangle (`net::ERR_BLOCKED_BY_ORB`). | Open `/reno/cities/reno-adu-builder/` at 375px wide; the hero image box at the top is solid grey. |
| `/reno/cities/sparks-adu-builder/` | high | Hero image fails to load and renders as a large solid grey rectangle (`net::ERR_BLOCKED_BY_ORB`). | Open `/reno/cities/sparks-adu-builder/` at 375px wide; the hero image box at the top is solid grey. |
| `/reno/project/3-story-duplex/` | medium | FontAwesome font files return 404: `/wp/reno/webfonts/fa-solid-900.woff2`, `.woff`, `.ttf`. | Open `/reno/project/3-story-duplex/` with DevTools Network tab open; three 404 font requests appear. |
| `/reno/`, `/reno/adu-models/` | medium | Slick carousel font files return 404: `/wp/reno/css/fonts/slick.woff`, `slick.ttf` (and `/wp/reno/css/ajax-loader.gif` on `/reno/adu-models/` and `/reno/blog/`). | Open those pages with DevTools Network tab open; font/image 404 requests appear. |
| `/adu-projects/`, `/blog/`, `/reno/adu-projects/`, `/reno/blog/` | medium | Client fetch requests to CMS feeds return 404: `/cms-feed/main/projects/?page=1`, `/cms-feed/main/`, `/cms-feed/reno/projects/?page=1`, `/cms-feed/reno/`. | Open those pages with DevTools Network tab open; each triggers a 404 `Fetch` request. (Expected on non-CMS branch if those routes only exist on `cms`, noted here for visibility.) |
| `/contact-us/`, `/reno/contact-us/` | medium | Email address wraps mid-extension: `contact@imkatconstruction.c` on line 1 and `om` on line 2. | Open `/contact-us/` or `/reno/contact-us/` at 375px wide and look at the "EMAIL US" card. |
| `/reno/adu-models/`, `/reno/adu-projects/`, `/reno/blog/`, `/reno/contact-us/`, `/reno/cities/reno-adu-builder/`, `/reno/cities/sparks-adu-builder/` | medium | When scrolled down on Reno pages, the sticky header bar switches to a dark grey background while keeping the dark-text IMKAT logo, creating very low dark-on-dark contrast. (At `scrollY = 0` on `/reno/contact-us/` the header is white and legible.) | Scroll slightly down any Reno page at 375px wide and look at the top-left logo. |
| `/blog/` | medium | At `scrollY = 0`, the top pill badge on the featured hero card is partially tucked behind the fixed white header. | Open `/blog/` at 375px wide without scrolling; the tan pill above the date is clipped at the top edge. |
| `/reno/cities/reno-adu-builder/`, `/reno/cities/sparks-adu-builder/` | medium | City hero copy runs the stat/license lines together without spacing or checkmarks and references California (`"150+ ADUs built across California"`, `"CA #1094866"`) and `(916) 702-7802` on Reno/Sparks, NV pages. | Open either page at 375px wide and read the hero card below the broken image box. |
| `/reno/contact-us/` | low | "VISIT OUR OFFICE" card lists `"1300 National Dr #120, Sacramento, CA"` on the Reno contact page. | Open `/reno/contact-us/` at 375px wide and look at the third contact card. |
| `/models/model-a1/` | low | Spec label reads `"462 sq"` instead of `"462 sq ft"` (verified in DOM `<span>`, not CSS clipping). | Open `/models/model-a1/` at 375px wide and look under the `Model A1` heading. |
| `/adu-models/`, `/reno/adu-models/` | low | Secondary hero button `"View Completed Projects"` wraps onto two lines with the house icon floating to the right; the bedroom filter bar shows a faint grey scrollbar/progress strip underneath its bottom border. | Open `/adu-models/` or `/reno/adu-models/` at 375px wide. |
| `/adu-projects/`, `/reno/adu-projects/` | low | Primary hero button `"Book Free Consultation"` wraps onto two tall lines; the bedroom filter tab bar clips `"03 Bedroom"` on the right edge (`"03 Bedr"`). | Open `/adu-projects/` or `/reno/adu-projects/` at 375px wide. |
| `/blog/`, `/reno/blog/` | low | Category filter bar clips `"Guides"` on the right edge (`"Guide"`) at 375px wide with no obvious scroll indicator. | Open `/blog/` or `/reno/blog/` at 375px wide and scroll down to the dark category filter bar. |
| `/cities/` | low | First checklist item `"30+ years of combined experience"` wraps onto two centered lines next to its left-aligned checkmark icon; hero body copy also starts with a typo (`"We IMKAT is one of the leading..."`). | Open `/cities/` at 375px wide and look at the hero card. |

## Missing Reno Routes (HTTP 404)

These two URLs from the main-site checklist do not have a Reno copy:

- `/reno/events/duplex-adu-open-house/` — HTTP 404
- `/reno/garage-conversion/` — HTTP 404 (checked `/reno/garage-conversion-adu-turn-your-garage-into-a-livable-home/` instead, which returns HTTP 200)

## Pages Checked

### Main Site (18 pages)

| Page | Overflow (375px) | Failed Requests | Notes |
|------|------------------|-----------------|-------|
| `/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/adu-models/` | No (`scrollWidth: 375`) | 0 | Low: button wrap & faint scrollbar under filter tabs. |
| `/models/model-a1/` | No (`scrollWidth: 375`) | 0 | Low: spec reads `"462 sq"` (missing `"ft"`). |
| `/adu-projects/` | No (`scrollWidth: 375`) | 1 (`404 /cms-feed/main/projects/?page=1`) | Medium: 404 fetch; Low: button wrap & `"03 Bedr"` clip. |
| `/project/3-story-duplex/` | No (`scrollWidth: 375`) | 0 | No layout issues found; gallery slider works. |
| `/cities/` | No (`scrollWidth: 375`) | 0 | Low: checklist alignment & `"We IMKAT is"` typo. |
| `/cities/sacramento-adu-builder/` | No (`scrollWidth: 375`) | 0 | No layout issues found at `scrollY = 0`. |
| `/cities/albany-adu-builder/` | No (`scrollWidth: 375`) | 0 | No layout issues found (office-site city page). |
| `/blog/` | No (`scrollWidth: 375`) | 1 (`404 /cms-feed/main/`) | Medium: 404 fetch & top hero badge clipped under header; Low: `"Guide"` clip. |
| `/adu-laws-in-california-2026-what-actually-changed/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/adu-financing-options-in-california-2026/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/events/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/events/duplex-adu-open-house/` | No (`scrollWidth: 375`) | 0 | No layout issues found (form not submitted). |
| `/interior/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/packages/package-1/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/adu-finance/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/garage-conversion/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/contact-us/` | No (`scrollWidth: 375`) | 0 | Medium: email wraps mid-extension (`contact@imkatconstruction.c` / `om`). |

### Reno Site (17 pages)

| Page | Overflow (375px) | Failed Requests | Notes |
|------|------------------|-----------------|-------|
| `/reno/` | No (`scrollWidth: 375`) | 2 (`404 slick.woff`, `slick.ttf`) | Medium: 404 slick font files. |
| `/reno/adu-models/` | No (`scrollWidth: 375`) | 3 (`404 ajax-loader.gif`, `slick.woff`, `slick.ttf`) | Medium: 404 assets & dark scrolled header logo contrast; Low: button wrap. |
| `/reno/models/model-a1/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/reno/adu-projects/` | No (`scrollWidth: 375`) | 1 (`404 /cms-feed/reno/projects/?page=1`) | Medium: 404 fetch & dark scrolled header logo contrast; Low: button wrap & `"03 Bedr"` clip. |
| `/reno/project/3-story-duplex/` | No (`scrollWidth: 375`) | 3 (`404 fa-solid-900.{woff2,woff,ttf}`) | Medium: 404 FontAwesome icons. |
| `/reno/cities/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/reno/cities/reno-adu-builder/` | No (`scrollWidth: 375`) | 1 (`net::ERR_BLOCKED_BY_ORB` Image) | High: broken grey hero image; Medium: dark logo contrast & CA copy on NV page. |
| `/reno/cities/sparks-adu-builder/` | No (`scrollWidth: 375`) | 1 (`net::ERR_BLOCKED_BY_ORB` Image) | High: broken grey hero image; Medium: dark logo contrast & CA copy on NV page. |
| `/reno/blog/` | No (`scrollWidth: 375`) | 2 (`404 /cms-feed/reno/`, `ajax-loader.gif`) | Medium: 404 fetch/asset & dark scrolled header logo contrast; Low: `"Guide"` clip. |
| `/reno/adu-laws-in-california-2026-what-actually-changed/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/reno/adu-financing-options-in-california-2026/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/reno/events/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/reno/interior/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/reno/packages/package-1/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/reno/adu-finance/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/reno/garage-conversion-adu-turn-your-garage-into-a-livable-home/` | No (`scrollWidth: 375`) | 0 | No layout issues found. |
| `/reno/contact-us/` | No (`scrollWidth: 375`) | 0 | Medium: email wraps mid-extension & dark scrolled header logo contrast; Low: Sacramento address shown. |

## Build Verification

- `npm run build` **passed** (Next.js 15.5.29; compiled cleanly, linting/type checks passed, 733/733 static pages generated).
