# E11: Project & Service Pages vs Live Check

Date checked: `2026-12-17`. Branch: `antigravity/pages-vs-live`.
Checked all **110 project pages** (`57` main + `53` Reno) and all **23 service pages** (`12` main + `11` Reno) against `https://imkatconstruction.com` using production SSR HTML (`npm run build` + `npx next start -p 3018`).
*Note: Visual browser inspection at `375px` and `1280px` could not be run because Chrome remote debugging (`DevToolsActivePort`) was unavailable.*

---

## 1. Project Pages (110 pages: 57 Main + 53 Reno)

| Page | Width | Live shows | We show | How bad it is |
|---|---|---|---|---|
| All `57` Main project pages (`/project/*`) & all `53` Reno project pages (`/reno/project/*`) | All (SSR) | `200`, same `H1`. Uses original Elementor single-project layout: `Ready to Build Your Own ADU ?` CTA, `Attached ADU` / `736 SQFT ADU` / `Burnett Duplex ADU` related cards, `Frequently Asked Questions About ADUs`. | `200`, same `H1`. Uses redesigned `ProjectTemplate`: adds `H2: A home like this on your lot` and `H2: Questions about a home like this`, changes CTA heading to `H2: Ready to Build Your Own ADU?`, and shows different related project cards (e.g. `Duplex ADU` ×3 on `/project/3-story-duplex/`). | **medium** (shared template drift — scheduled for F5) |

---

## 2. Service Pages (23 pages: 12 Main + 11 Reno)

| Page | Width | Live shows | We show | How bad it is |
|---|---|---|---|---|
| `/detached-adu/` | All (SSR) | `H1: Home Extension Contractors in Sacramento`, `H2: Build the Space You’ve Been Dreaming Of`, `H3: Room Additions`, `H3: Second-Story Additions`, `H3: Kitchen Extensions`, `H2: Love Your Home? Just Make It Bigger.` | `H1: Detached ADU Builders in Sacramento` (entirely different service page content). | **high** |
| `/garage-conversion/` | All (SSR) | `301` redirect to `/` (`https://imkatconstruction.com/`). | Dedicated Garage Conversion service page (`200`). | **medium** |
| `/about-us/` | All (SSR) | `H2: Building Together`, `H2: We Build Spaces.`, `H2: You Build Memories.`, `H3: Years Experience`, `H3: In-House Team`, `H3: Google Rating`, `H2: Join the IMKAT community and watch every build take shape.` | Redesigned About Us layout (different sections/headings). | **medium** |
| `/adu-retirement/` & `/reno/adu-retirement/` | All (SSR) | `H2: The Smarter Way to Retire`, `H3: 3x`, `H3: 30%`, `H3: 50%`, `H3: 1/5`, `H3: Nutritious Meals Delivered`, `H3: 3 Months of Assisted Living Free Offer`, `H3: Features`/`Cost`/`Independence`… (`17` images on Reno). | Redesigned layout (`H2: Affordable Today. Valuable for Years.`, `H3: 3 Months of Assisted Living, Free`, `H2: Flexible Financing to Build Your Retirement ADU`; `32` images on Reno). | **medium** |
| `/adus-for-investors/` & `/reno/adus-for-investors/` | All (SSR) | `H2/H3: Homeowner 🏡`, `Real Estate Investors 💼`, `Developers & Builders 🏘️️`, `Retirees 👵`, `H2: Real Projects. Real Income. Built for Investors Like You`, `ADU Type:`/`Location:`/`Total Cost:`/`Rental Income:`/`Break-Even:`, `4` CTA buttons. | Redesigned layout (`H3: Up to 35% Higher Property Value`, `Monthly Rental Income`, `H2: Built for Investors Like You`, `H2: Start Building Passive Income Today`, `1` CTA button). | **medium** |
| `/tiny-home-builder/` & `/reno/tiny-home-builder/` | All (SSR) | `H2/H3: Property Review` → `Walkthrough & Handover`, `H3: Licensed & Insured Team`, `City of Reno`/`City of Sparks`/`Storey County`/`Washoe County`/`Douglas County`/`Lyon County`, `7` CTA buttons. | Redesigned layout (`H3: Experienced Team`, `Washoe County`..`Storey County` without `City of Reno`/`City of Sparks` headings, `3` CTA buttons). | **medium** |
| `/adu-finance/` & `/reno/adu-finance/` | All (SSR) | `4` CTA buttons, `22` images (Reno), `Attached ADU`/`490 SQFT ADU`/`Model B1 ADU` project cards. | `0` CTA buttons, `17` images (Reno), `Ottoman ADU`/`Office ADU`/`Spanish ADU` cards. | **medium** |
| `/contact-us/` & `/reno/contact-us/` | All (SSR) | `H1: Contact IMKAT Homes-`, `H3: contact@imkatconstruction.com`, `H3: (916) 702-7802` / `(775) 525-9346`, `H3: 1300 National Dr #120, Sacramento, CA`, `H2: Let Us Know How We Can Help`, `2` buttons. | `H1: Contact IMKAT Homes`, `H2: Let us know how we can help`, `0` buttons. | **medium** |
| `/reno/detached-adu/` | All (SSR) | `H2: Ready to Build Your Attached ADU in Sacramento?` & `Ready to Build Your Detached ADU in Sacramento?` | `H2: Ready to Build Your Attached ADU in Reno?` (twice — both headings say `Attached ADU in Reno?`). | **low** |
| `/reno/permits/` | All (SSR) | `H2: Structural & Title 24 Engineering You Can Trust` | `H2: Structural & Energy Code Engineering You Can Trust` (Nevada adaptation). | **low** |
| `/attached-adu/` & `/adu-process/` | All (SSR) | Same sections/layout; different project card order (`736 SQFT ADU`, `Burnett Duplex ADU`). | Same sections/layout; different CMS project card order (`Spanish ADU`, `Davis ADU`, `749 SQFT ADU`). | ok (card order) |
| `/adu-design/`, `/permits/`, `/reno/attached-adu/`, `/reno/adu-design/`, `/reno/about-us/`, `/reno/adu-process/` | All (SSR) | — | **same as live** — identical `H1`, headings, images, buttons, and `tel:` links. | ok |
