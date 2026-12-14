# Task C9 — Second responsive check (375px, 768px, 1280px)

Date: 2026-12-14
Tested against: `http://localhost:3459` (`next start`, branch `session-c/reno-blog` based on `origin/main` `99d261d`)
Mode: **Report only** — no code or content fixes made, **no forms submitted**.

*Note: `session-c/photos-phone` is checked out in another worktree, so this report is committed on `session-c/reno-blog` for Session B to pick up. Also note `evaluate_script` timed out waiting for the browser permission prompt, so all 20 pages (60 viewport checks) were inspected visually via screenshots/snapshots rather than programmatic `scrollWidth`/`naturalWidth` sweeps.*

## Pages checked & widths (20 pages)

| Group | Page | Widths checked | Result |
| --- | --- | --- | --- |
| Main | `/` | 375px, 768px, 1280px | Issues found (header contrast at 1280px; menu/popup pass) |
| Main | `/our-offices/` | 375px, 768px, 1280px | Issues found (header nav wrapping at 1280px; map crop minor at 375px) |
| Main | `/adu-process/` | 375px, 768px, 1280px | Issues found (narrow Phase 1 column at 375px/768px; header nav wrapping at 1280px; black project cards before scroll) |
| Main | `/events/` | 375px, 768px, 1280px | Issues found (header nav wrapping at 1280px) |
| Main | `/contact-us/` | 375px, 768px, 1280px | Issues found (header nav wrapping at 1280px; email stays 1 line, tight right padding at 375px) |
| Main | `/blog/` | 375px, 768px, 1280px | Issues found (hero contrast, stretched `Read More` at 375px, floating `01` button at 1280px, header nav wrapping, 404 console error) |
| Main | `/cities/` | 375px, 768px, 1280px | Issues found (header nav wrapping at 1280px; checklist alignment at 375px; gap below hero at 768px) |
| Main | `/adu-models/` | 375px, 768px, 1280px | Issues found (header nav wrapping at 1280px; tall wrapped hero button & scrolling filter pills at 375px) |
| Main | `/adu-projects/` | 375px, 768px, 1280px | Issues found (header nav wrapping at 1280px; tight badge/tall button/scrolling filter pills at 375px; 404 console error) |
| Reno | `/reno/` | 375px, 768px, 1280px | Issues found (hero H1 contrast over bright stucco/windows; 2-line badge at 375px) |
| Reno | `/reno/adu-process/` | 375px, 768px, 1280px | Issues found (dark logo & nav text over dark hero sky at all widths; narrow Phase 1 column at 375px/768px) |
| Reno | `/reno/events/` | 375px, 768px, 1280px | No layout issues (minor copy/button label notes only) |
| Reno | `/reno/contact-us/` | 375px, 768px, 1280px | No layout issues (minor Sacramento office/placeholder copy note) |
| Reno | `/reno/adu-rules-reno-sparks-washoe-county/` | 375px, 768px, 1280px | **No problems found** |
| Local | `/sacramento/` | 375px, 768px, 1280px | Issues found (hero H1 invisible at 375px; header contrast at 1280px; 2-line badge at 375px) |
| Local | `/bay-area/` | 375px, 768px, 1280px | Issues found (hero H1 invisible at 768px & 1280px on 1-Bedroom slide) |
| Local | `/walnut-creek/` | 375px, 768px, 1280px | Issues found (hero H1 invisible at 375px; header contrast at 1280px) |
| Local | `/san-jose/` | 375px, 768px, 1280px | Issues found (hero H1 invisible at 768px & 1280px on 1-Bedroom slide) |
| Landing | `/stockton/` | 375px, 768px, 1280px | Issues found (header nav wrapping at 1280px; CTA wrap & tight BBB logo spacing at 375px; 4.9 vs 4.8 rating inconsistency) |
| Landing | `/general-landing/` | 375px, 768px, 1280px | Issues found (slow hero BG paint; white logo on light-grey sticky header at 768px) |

## Interactive checks on `/` (no form submitted)

- **Mobile menu (375px):** Opens and closes cleanly; links and CTAs fit. *A11y note:* hamburger link lacks `aria-label`.
- **Estimate popup (1280px):** Opens cleanly, selected `Detached ADU`, clicked `Continue` to reach Step 2, closed cleanly. *A11y note:* container lacks `role="dialog"`.
- **Estimate popup (375px):** Opens cleanly from mobile menu and closes cleanly with `Escape`. 3 option cards sit in a 2-column grid, leaving `Garage Conversion` orphaned on row 2.
- **Brochure popup:** Not found in the `/` header/hero snapshot.

## Issues found

| Page | Width | What is wrong | How to see it | Severity |
| --- | --- | --- | --- | --- |
| `/our-offices/`, `/adu-process/`, `/events/`, `/contact-us/`, `/blog/`, `/cities/`, `/adu-models/`, `/adu-projects/`, `/stockton/` | 1280px | Desktop header nav labels and the `Get an Estimate` button wrap onto 2 lines (Reno light-bg pages stay cleanly on 1 line). | Load any listed internal page at 1280px and inspect the top header. | high |
| `/reno/adu-process/` | 375px, 768px, 1280px | Dark IMKAT logo and dark nav link text sit over a dark blurred hero sky (severe low contrast). | Load `/reno/adu-process/` and look at the transparent header. | high |
| `/sacramento/`, `/bay-area/`, `/walnut-creek/`, `/san-jose/` | 375px (`/sacramento/`, `/walnut-creek/`), 768px & 1280px (`/bay-area/`, `/san-jose/`) | Hero H1 is completely invisible (likely entrance animation opacity or 1-Bedroom slide layer). | Open the page and view the hero above the fold. | high |
| `/adu-process/`, `/reno/adu-process/` | 375px, 768px | `PHASE 1 / Plan & Prepare` intro column is squished narrow instead of stacking full-width, wrapping copy to 1–2 words per line. | Scroll below hero to `The IMKAT ADU Journey` at 375px or 768px. | high |
| `/blog/` | 1280px | Slider `01` pagination circle button floats outside the hero card off to the right in empty white space. | Load `/blog/` at 1280px and look right of the featured blog hero image. | high |
| `/blog/` | 375px | `Read More` button stretches full width with a dark translucent gradient fill across the middle of the featured hero photo. | Load `/blog/` at 375px. | high |
| `/`, `/sacramento/`, `/walnut-creek/` | 1280px | Right-side transparent header links (`Resources`, `Contact`) sit over bright sky/tree branches with low contrast. | Load page at 1280px. | medium |
| `/reno/` | 375px, 768px, 1280px | White hero H1 crosses bright white stucco/windows with low text contrast. | Load `/reno/`. | medium |
| `/blog/` | 768px, 1280px | Hero `FEATURED BLOG` badge, date, and white H1 sit over bright white glass doors with low contrast. | Load `/blog/` at 768px or 1280px. | medium |
| `/blog/`, `/adu-projects/` | All widths | Generic console `404 (Not Found)` error. | Open DevTools console while loading the page. | medium |
| `/cities/` | 375px | Checklist item `30+ years of combined experience` wraps centered onto 2 lines while checkbox icon stays far left. Also lowercase `california adu builders`. | Load `/cities/` at 375px. | medium |
| `/general-landing/` | 768px | White IMKAT logo on sticky light-grey header has very low contrast. | Scroll past hero at 768px. | medium |
| `/general-landing/` | 1280px | Hero background photo (`Fairway-DJI-0377-1-scaled.jpg`) paints late (shows flat grey gradient until loaded). | Load `/general-landing/` at 1280px. | medium |
| `/adu-process/` | 1280px | 3 cards under `Recently Completed ADUs` painted solid black before scroll (likely lazy-load). | Full-page capture without scrolling first. | medium |
| `/adu-models/` | 375px | `View Completed Projects` button wraps to 2 lines in a tall pill; filter pills scroll horizontally. | Load `/adu-models/` at 375px. | low |
| `/adu-projects/` | 375px | `COMPLETED PROJECTS` badge touches top edge of hero card; `Book Free Consultation` button wraps to 2 lines; filter pills scroll (`03 Bedr` cut off). | Load `/adu-projects/` at 375px. | low |
| `/stockton/` | 375px | `See what my ADU would cost →` wraps awkwardly; `Google rating · 100+ reviews` crowds the BBB A+ logo. | Load `/stockton/` at 375px. | low |
| `/stockton/` | All widths | Hero shows `4.9 · 100+ Google reviews`, trust bar right below shows `4.8 Google rating · 100+ reviews`. | Compare hero and trust bar on `/stockton/`. | low |
| `/reno/`, `/sacramento/` | 375px | Eyebrow pill badge wraps to 2 lines left-aligned inside a wide tan pill. | Load at 375px. | low |
| `/contact-us/`, `/reno/contact-us/` | 375px | `contact@imkatconstruction.com` does not wrap, but sits ~12px from the right card edge. | Load at 375px. | low |
| `/reno/events/`, `/reno/contact-us/` | All widths | Minor leftover California/Sacramento copy (`(916) 702-7802`, `"across California"`, `"Follow Us on"`, Sacramento office address & `(916)` placeholder). | Check cards and footer. | low |
| `/our-offices/` | 375px | Initial map zoom cuts off `Pleasanton` and `San Jose` pins below frame. | Load `/our-offices/` at 375px. | low |
| `/cities/` | 768px | Large (~120px) empty vertical gap between hero and `Where We Build ADUs Across California`. | Load `/cities/` at 768px. | low |
| `/` | 375px | Estimate popup leaves `Garage Conversion` orphaned on row 2; hamburger trigger missing `aria-label`; popup missing `role="dialog"`. | Open menu → `Get an Estimate` at 375px. | low |
| `/general-landing/` | 1280px | Decorative underline SVG under `ADU` has a slightly wide gap after `Your Full-Service`. | Load `/general-landing/` at 1280px. | low |
