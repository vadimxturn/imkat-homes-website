# E7: Popups & Forms Check

> **Review (2026-12-17), checked against https://imkatconstruction.com (rule 0, live wins):** nothing to change. The
> finance quiz and the event sign-up popup fit at 375px on our deployed site (phone emulation; nothing cut off). The
> missing `*` on finance steps 2-4, the California placeholders on Reno and San Jose forms, the Sacramento office on the
> San Jose contact page and the Reno About "Play Video" (no video on live either) all match live. The Reno past-event
> links to `/events/` belong to our event layout: F4.

Date checked: `2026-12-16`. Branch: `antigravity/popups-check`.
Tested against production build (`npm run build` + `npx next start -p 3015`) at `375px` and `1400px` across **Main (`/`)**, **Reno (`/reno/`)**, and **San Jose (`/san-jose/`)**.
All final Send / Submit buttons were **not** clicked (stopped at the last step after checking labels and `*` required marks).

---

## Summary Table

| Site | Page | Width | What is wrong | How to see it | How bad it is |
|---|---|---|---|---|---|
| Main | `/adu-finance/` (Finance quiz `#7764`) | `375px` | Horizontal overflow/clipping: `Close` button is cut off on the right (`Clo...`), heading/subtitle text and right borders of credit score cards are clipped. | Open `/adu-finance/` at `375px` and click `Get Pre-Approved Today`. | **high** |
| Main | `/open-event/` (Event Notify Me `#29966`) | `375px` | Horizontal overflow/clipping: `×` close button is pushed off-screen right; heading (`Get Notified Abou[t]...`), input right edges, and `Submit Message` button are clipped. | Open `/open-event/` at `375px` and click `Notify Me`. | **high** |
| Main | `/adu-finance/` (Finance quiz `#7764`) | `1400px` | Steps 2–4 (`Enter Estimated Home Value`, `Mortgage Balance`, `Borrow Amount`) have `required` inputs without `*` on their labels (steps 5–6 have `*`). Step 1 right-side step icon has no label; Step 6 hides the dotted line/right icon. | Click `Get Pre-Approved Today` on `/adu-finance/` and advance through all 6 steps. | **medium** |
| Main | `/` (Get an Estimate quiz `#6531`) | `1400px` | Step 2 (`SIZE ESTIMATE`) → Step 3 (`DETAILS`) skips bar 3 (`BUDGET`) in the 6-bar progress indicator; cards, Back, labels, and `*` required marks (`Email*`, `Phone Number*`) work cleanly. | Click `Get an Estimate` → select Detached ADU → Continue → select 500–1,000 sq ft → Continue. | **low** |
| Main | `/` (Header) | `1400px` | No phone button/dropdown in desktop header (`(916) 702-7802` is in footer only). | Inspect desktop header on `/`. | **low** |
| Main | `/`, `/about-us/`, `/adu-models/`, `/adu-finance/` | `375px`, `1400px` | No second brochure popup or video popup trigger found on these pages. | Inspect `/`, `/about-us/`, `/adu-models/`, `/adu-finance/`. | **low** |
| Main | `/` (Mobile menu `#128`), `/` (`#6531` at `375px`), `/` (`#5650` Design Brochure), `/refer-a-client/` (`#4691`), `/career/` (`#6323`), `/open-event/` (`#29966` at `1400px`), `/events/duplex-adu-open-house/`, `/events/sacramento-adu-seminar/` | `375px`, `1400px` | **all fine** — open/close cleanly, required `*` marks match inputs, `(916) 702-7802` phone and main links match. | — | ok |
| Reno | `/reno/about-us/` (Video popup) | `375px`, `1400px` | Clicking `Play Video` does not open any video popup/lightbox, and the video thumbnail area behind the button is blank. | Open `/reno/about-us/`, scroll to "What Makes IMKAT Homes Different", click `Play Video`. | **medium** |
| Reno | `/reno/events/sacramento-adu-seminar/` | `1400px` | Past event (no RSVP form); phone `(775) 525-9346` is correct, but `NEXT EVENT` and `See upcoming events` links point to `/events/duplex-adu-open-house/` and `/events/` (missing `/reno/` prefix). | Open `/reno/events/sacramento-adu-seminar/` and inspect event links. | **medium** |
| Reno | `/reno/adu-finance/` (Finance quiz `#7764`) | `375px`, `1400px` | Steps 2–4 (`Enter Estimated Home Value`, `Mortgage Balance`, `Borrow Amount`) have `required` inputs without `*` on labels (steps 5–6 have `*`). Open/close, Back, and `(775) 525-9346` placeholder work cleanly. | Click `Get Pre-Approved Today` on `/reno/adu-finance/` and advance to steps 2–4. | **low** |
| Reno | `/reno/` (`#5650` Brochure), `/reno/refer-a-client/` (`#4691`), `/reno/career/` (`#6323`), `/reno/open-event/` (`#29966`) | `375px`, `1400px` | Form placeholders use California values: `(916) 555-7890` and `e.g Great Sacramento` instead of Reno `(775)` / Reno area. Career links properly to `/reno/career/`; open/close and `*` labels work cleanly. | Open each popup on `/reno/`, `/reno/refer-a-client/`, `/reno/career/`, `/reno/open-event/`. | **low** |
| Reno | `/reno/` (Header) | `1400px` | No phone button/dropdown in desktop header (footer has `775-525-9346` `tel:7755259346`). | Inspect desktop header on `/reno/`. | **low** |
| Reno | `/reno/` (Mobile menu `#128` at `375px`), `/reno/` (Get an Estimate quiz `#6531`) | `375px`, `1400px` | **all fine** — opens/closes cleanly, `775-525-9346` and `/reno/` links match, all 6 quiz steps & Back work. | — | ok |
| San Jose | `/san-jose/contact-us/` (Office card & map) | `375px`, `1400px` | `VISIT OUR OFFICE` card and embedded Google Map show Sacramento office (`1300 National Dr #120, Sacramento, CA`) on the San Jose Contact page (`CALL US` `(669) 348-3233` and Contact Us form are fine). | Open `/san-jose/contact-us/` and view contact cards + map below `CALL US`. | **medium** |
| San Jose | `/san-jose/adu-finance/` (Finance quiz `#7764`) | `375px`, `1400px` | Steps 2–4 (`Enter Estimated Home Value`, `Mortgage Balance`, `Borrow Amount`) have `required` inputs without `*` on labels (`(669) 348-3233` placeholder, Back, and open/close work cleanly). | Click `Get Pre-Approved Today` on `/san-jose/adu-finance/`. | **low** |
| San Jose | `/san-jose/refer-a-client/` (Referral `#4691`) | `375px`, `1400px` | `Client City / Area` placeholder says `e.g Great Sacramento` instead of San Jose / South Bay; `(669) 348-3233` placeholders, `*` marks, and open/close work cleanly. | Click `Refer a Homeowner` on `/san-jose/refer-a-client/`. | **low** |
| San Jose | `/san-jose/` (Mobile menu `#128`, desktop header, `#6531` Get an Estimate quiz, `#5650` Brochure, shared header/footer links) | `375px`, `1400px` | **all fine** — opens/closes cleanly, `(669) 348-3233` (`tel:6693483233`) and `/san-jose/` links match, all quiz steps & Back work. | — | ok |
