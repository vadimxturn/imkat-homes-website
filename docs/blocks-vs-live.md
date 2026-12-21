# E12: Shared Blocks vs Live Check

Date checked: `2026-12-17`. Branch: `antigravity/blocks-vs-live`.
Checked all 5 shared blocks (**FAQ**, **Reviews**, **Areas We Serve**, **Estimate box**, **Stats row**) across every page type against `https://imkatconstruction.com` using production HTML (`npm start` on port `3019`).

---

## 1. FAQ

| Page type | Live shows | We show | Status |
|---|---|---|---|
| Main Home (`/`), Reno Home (`/reno/`), Office Homes (`/san-jose/`, `/bay-area/`, `/walnut-creek/`, `/sacramento/`) | Elementor `elementor-widget-accordion` / `elementor-widget-n-accordion` full-width list with dark/white bar toggles. | **same as live** (`elementor-widget-accordion`, no `imk-faq`). | ok |
| Services (Captured & Restyled: `/adu-design/`, `/adu-retirement/`, etc.) | Elementor `elementor-widget-accordion` section. | Restyled `imk-faq` (`FaqSection.tsx`): two-column layout with sticky left heading/eyebrow + `"Need help?"` box with arrow button, and `<details>` accordion on the right. | differs (F6) |
| Models (`/models/*`) | Elementor `elementor-widget-accordion` section. | Restyled `imk-faq` two-column `<details>` layout. | differs (F6) |
| Projects (`/project/*`) | Elementor `elementor-widget-accordion` section. | Restyled `imk-faq` two-column `<details>` layout. | differs (F6) |
| Blog Posts (`/adu-appraisal/`, etc.) | Elementor `elementor-widget-accordion` section. | Restyled `imk-faq` two-column `<details>` layout. | differs (F6) |
| Cities (`/cities/*`) | Elementor `elementor-widget-accordion` section. | Restyled `imk-faq` two-column `<details>` layout. | differs (F6) |
| Events (`/events/*`) | Elementor `elementor-widget-accordion` section. | Restyled `imk-faq` two-column `<details>` layout. | differs (F6) |

---

## 2. Reviews

| Page type | Live shows | We show | Status |
|---|---|---|---|
| Main Home (`/`), Reno Home (`/reno/`), Office Homes | Trustindex JS widget (`ti-widget`) horizontal review carousel with Google badge and arrow controls. | Restyled `imk-rev--landing` static two-row CSS marquee wall (`imk-rev__wall`, `imk-rev__row--left` / `imk-rev__row--right`) with review cards (`imk-rev__card`). | differs (F6) |
| Services (Captured, e.g. `/adu-design/`) | Trustindex JS widget (`ti-widget`) carousel. | Neither `ti-widget` nor `imk-rev` rendered in `<main>`. | **missing** |
| Services (Restyled, e.g. `/adu-retirement/`), Models, Projects, Blog Posts, Cities, Events | Trustindex JS widget (`ti-widget`) carousel. | Restyled `imk-rev` full section (eyebrow, title, Google rating badge `imk-rev__badge`, and two-row marquee wall `imk-rev__wall`). | differs (F6) |

---

## 3. Areas We Serve

| Page type | Live shows | We show | Status |
|---|---|---|---|
| Main Home (`/`), Reno Home (`/reno/`), Office Homes | Elementor `Areas We Serve` section with county/city columns and `H3` links. | **same as live** (`Areas We Serve`, no `imk-areas`). | ok |
| Services, Models, Projects, Blog Posts, Events | Elementor `Areas We Serve` section. | **same as live** (captured `Areas We Serve` section). | ok |
| Cities (`/cities/*`) | Elementor `Areas We Serve` section. | Restyled `imk-city-near` (`imk-city-near__grid` + `imk-city-chips` nearby-city pill links). | differs (F3) |

---

## 4. Estimate Box (`Estimate Your ADU Cost in Minutes` / `Let's Build Your Dream ADU Together`)

| Page type | Live shows | We show | Status |
|---|---|---|---|
| Main Home (`/`), Reno Home (`/reno/`), Office Homes | `Estimate Your ADU Cost in Minutes` interactive cost calculator / Elementor box. | **same as live** (`Estimate Your ADU Cost in Minutes`). | ok |
| Blog Posts | `Let’s Build Your Dream ADU Together` responsive wide/phone Elementor CTA box. | **same as live** (`BuildCta.tsx` using the original Elementor container IDs and responsive wide/phone layout). | ok |
| Projects | `Let’s Build Your Dream ADU Together` + `Ready to Build Your Own ADU ?` Elementor box. | `BuildCta.tsx` (`Let’s Build Your Dream ADU Together`) + redesigned `A home like this on your lot` / `Ready to Build Your Own ADU?`. | differs (F5) |
| Services, Models, Cities, Events | Not shown. | Not shown (**same as live**). | ok |

---

## 5. Stats Row

| Page type | Live shows | We show | Status |
|---|---|---|---|
| Main Home (`/`), Reno Home (`/reno/`), Office Homes | Elementor stats strip (`200+` / `250+ ADUs`, `4.9` / `4.8` Google rating). | **same as live** (except `/sacramento/` shows `250+` vs live `200+`, and `/walnut-creek/about-us/` shows `4.8` vs live `4.9`). | ok (2 minor diffs) |
| Services (Captured, e.g. `/adu-design/`) | Elementor stats strip. | **same as live**. | ok |
| Services (Restyled, e.g. `/adu-retirement/`, `/about-us/`) | Elementor stats cards (`3x`, `30%`, `50%`, `1/5`, `Years Experience`, `In-House Team`, `Google Rating`). | Restyled `imk-svc-stats` / `imk-svc-statwrap` stat blocks. | differs |
| Cities (`/cities/*`) | Elementor stats strip. | Restyled `imk-city-team__stats` stat strip inside team section. | differs (F3) |
