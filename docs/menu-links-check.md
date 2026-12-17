# E8: Header, Mega Menu & Footer Links Check

> **Review (2026-12-17), checked against https://imkatconstruction.com:** nothing to change. The Reno Services links are
> the same as live (Detached ADUs is there; Reno has no attached ADU page on live). `href="/reno"` without the slash is
> on live too and only redirects.

Date checked: `2026-12-16`. Branch: `antigravity/menu-links`.
Tested against production build (`npm run build` + `npx next start -p 3014`) across **Main (`/`)**, **Reno (`/reno/`)**, and the **4 active office sites** (`/sacramento/`, `/bay-area/`, `/walnut-creek/`, `/san-jose/` — `/our-offices/` lists these 4 CA office sites plus Reno).

---

## Summary Table

| Site | Page | Width | What is wrong | How to see it | How bad it is |
|---|---|---|---|---|---|
| Reno | `/reno/` (header Services mega menu) | All (SSR HTML) | **`Detached ADUs` is missing** from the Reno Services menu (`Attached ADUs` is present; `/reno/detached-adu/` is a live page, so it should be listed alongside `Attached ADUs`). | Open `/reno/` and open the `Services` mega menu. | **high** |
| Reno | `/reno/` (header Home & footer Logo) | All (SSR HTML) | Home and footer logo links use `href="/reno"` without trailing slash, triggering a `308` redirect to `/reno/` on click. | Inspect `href` on the header `Home` link or footer logo link on `/reno/`. | **low** |
| Main | `/` (header, mega menu, footer) | All (SSR HTML) | **all fine** — every link returns HTTP `200` (0 `404`s), phone is `(916) 702-7802`, Services menu shows both `Detached ADUs` and `Attached ADUs`. | — | ok |
| Sacramento | `/sacramento/` (header, mega menu, footer) | All (SSR HTML) | **all fine** (note below) — 0 `404`s, footer phone is `(916) 702-7802`, Services menu shows both `Detached ADUs` and `Attached ADUs`. Only the home page and city pages exist under `/sacramento/`, so shared links point to the main site (any `/sacramento/<shared-slug>/` URL 308-redirects to main). | — | ok |
| Bay Area | `/bay-area/` (header, mega menu, footer) | All (SSR HTML) | **all fine** (note below) — 0 `404`s, footer phone is `(415) 233-4961` (matches `content/local/bay-area.json`), Services menu shows both `Detached ADUs` and `Attached ADUs`. Local subpages keep `/bay-area/`; shared main-only pages (`attached-adu`, `blog`, `refer-a-client`, `our-offices`, `privacy-policy`, `terms-and-conditions`) link to main. | — | ok |
| Walnut Creek | `/walnut-creek/` (header, mega menu, footer) | All (SSR HTML) | **all fine** (note below) — 0 `404`s, footer phone is `(925) 940-3904` (matches `content/local/walnut-creek.json`), Services menu shows both `Detached ADUs` and `Attached ADUs`. Local subpages keep `/walnut-creek/`; shared main-only pages link to main. | — | ok |
| San Jose | `/san-jose/` (header, mega menu, footer) | All (SSR HTML) | **all fine** (note below) — 0 `404`s, footer phone is `(669) 348-3233` (matches `content/local/san-jose.json`), Services menu shows both `Detached ADUs` and `Attached ADUs`. Local subpages keep `/san-jose/`; shared main-only pages link to main. | — | ok |
