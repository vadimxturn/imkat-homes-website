# E6: Model Page Images & Event Pages Audit

> **Review (2026-12-17), checked against https://imkatconstruction.com (rule 0, live wins):** nothing to change. The B3
> "Modern" button loads the R-3 render on live too: the owner must supply a B3 Modern render. The "Heighrs" typo and
> the event titles ending "ADU Builder in Sacramento" are on live too. The pre-rendered "Past event" text is our event
> layout, which F4 replaces with the live one.

Date checked: `2026-12-16`. Branch: `antigravity/images-events`.
Audited all **30 model pages** (15 main + 15 Reno) and **50 event pages** (29 main + 20 Reno + `/events/duplex-adu-open-house/`) rendered on `npm run dev` (`http://localhost:3012`). No code or content files were changed.

---

## Part 1: Model Page Pictures (30 pages — style buttons, floor plans, galleries)

*(Note: `L-1` and `Model B2` were already fixed by Session B in `ccfd115` and now pass cleanly.)*

| Page | Section | Exact file name seen | What is wrong | Severity |
|---|---|---|---|---|
| `/models/b-3-model/` | Style selector (`Modern` button) | `R3-ADU-Modern-Middle.webp` (full URL: `.../2026/02/05075534/R3-ADU-Modern-Middle.webp`) | **Wrong model image:** `Modern` style on Model B3 loads an **R-3** render (`R3-ADU-Modern-Middle.webp`). Classic (`B-3-Classic-Middle.webp`), Spanish (`B-3-Spanish-Middle.webp`), and Farmhouse (`B-3-Farmhouse-Middle.webp`) are all B-3. | **high** |
| `/reno/models/b-3-model/` | Style selector (`Modern` button) | `R3-ADU-Modern-Middle.webp` | Same wrong **R-3** render on the Reno Model B3 page. | **high** |
| Remaining **28 model pages** (`l-1`, `a1`, `a2`, `a3`, `a4`, `b1`, `b2`, `c1`, `c2`, `r1`, `r2`, `r3`, `s1`, `y-1`, main & Reno) | Style buttons, floor plan, gallery | — | **All fine** — every style image, floor plan, and gallery image filename matches its own model. | ok |

---

## Part 2: Event Pages (50 pages checked — typos, dates, city, size)

### Passed checks
- **Calendar weekdays vs dates:** **`0` mismatches** across all 50 pages.
- **Square footage consistency (`title`/`H1` vs body):** **`0` mismatches** across all 50 pages.
- **Time ranges:** All `AM`–`PM` ranges valid.

### Issues Found

| Page(s) | Field | Exact text seen | What is wrong | Severity |
|---|---|---|---|---|
| `/events/citrus-height-open-house/` & `/reno/events/citrus-height-open-house/` | `<h1>` & hero heading | `"748 SQFT ADU Open House In Citrus Heighrs"` | Typo: **`"Heighrs"`** instead of `"Heights"` (note: `<title>` spells `"Citrus Heights"` correctly). | **medium** |
| `/events/coffee-and-adus-in-concord/` | `<title>` | `"Coffee and ADUs in Concord - ADU Builder in Sacramento \| Imkat Homes"` | Title says `"in Concord"` and `"in Sacramento"` on the same Concord event (Gratitude Coffee Bar). | **medium** |
| `/events/pause-coffee-adu-meet-and-greet/` | `<title>` | `"Pause Coffee ADU Meet and Greet - ADU Builder in Sacramento \| Imkat Homes"` | Appends `"in Sacramento"` for a **Rocklin** event (`2168 Sunset Blvd, Rocklin, CA 95765`). | **low** |
| `/events/pause-coffee-meet-and-greet/` & `/events/pause-meet-and-greet/` | `<title>` | `"Pause Coffee Meet and Greet - ADU Builder in Sacramento \| Imkat Homes"` / `"Pause Meet and Greet  - ADU Builder in Sacramento \| Imkat Homes"` | Appends `"in Sacramento"` for **Fair Oaks** events (`8121 Madison Ave A1, Fair Oaks, CA 95628`), plus trailing space before `-` on `pause-meet-and-greet`. | **low** |
| `/events/ascolano-open-house-2/` | `<title>` | `"Ascolano Open House  - ADU Builder in Sacramento \| Imkat Homes"` | Appends `"in Sacramento"` for a **Fair Oaks, CA** event (plus extra space before `-`). | **low** |
| `/events/l-shape-adu-open-house/` | `<title>` | `"L-Shape ADU Open House - ADU Builder in Sacramento \| Imkat Homes"` | Appends `"in Sacramento"` for an **Orangevale** event (`<h1>`: `L-Shape ADU Open House in Orangevale`). | **low** |
| `/events/elk-grove-adu-open-house/` & `/events/elk-grove-attached-adu-open-house/` | `<title>` | `"Elk Grove ADU Open House - ADU Builder in Sacramento \| Imkat Homes"` / `"Elk Grove Attached ADU Open House - ADU Builder in Sacramento \| Imkat Homes"` | Appends `"in Sacramento"` on **Elk Grove** events. | **low** |
| `/events/748-sqft-citrus-heights-open-house/` | `<title>` | `"748 SQFT Citrus Heights Open House - ADU Builder in Sacramento \| Imkat Homes"` | Appends `"in Sacramento"` on a **Citrus Heights** event. | **low** |
| `/events/duplex-adu-open-house/` (Dec 18, 2026) | SSR `pastCard` markup | `"Past event ... This event is over. It took place on December 18, 2026."` | Server-rendered HTML shows `"Past event / This event is over"` before client JS (`site-extra.js`) checks the date (minor SSR note). | info |
| Remaining event pages | Text, dates, city, size | — | **All fine.** | ok |
