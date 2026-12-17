# E10: Blog Posts vs Live Check

Date checked: `2026-12-17`. Branch: `antigravity/blog-vs-live`.
Checked all **216 blog posts** (`108` main WordPress posts, `88` Reno WordPress posts, and `20` new Reno guide posts in `content/extra/reno-posts.json`) against `https://imkatconstruction.com` using production SSR HTML (`npm run build` + `npx next start -p 3017`), comparing `H1`, `H2–H4` headings in order, content images, tables, text length, and end-of-post boxes.
*Note: Visual browser inspection at `375px` and `1280px` could not be run because Chrome remote debugging (`DevToolsActivePort`) was unavailable.*

---

## Differences Found

| Page | Width | Live shows | We show | How bad it is |
|---|---|---|---|---|
| `/reno/what-is-a-casita/` | All (SSR) | Full article body with 8 `H2` sections (`What Is a Casita? Everything You Need to Know About This Backyard Living Trend`, `What Is a Casita?`, `Casita vs ADU: Are They the Same?`, `Why Homeowners Are Building Casitas`, `How Big Is a Casita?`, `How Much Does a Casita Cost?`, `Can I Build a Casita on My Property?`, `Ready to Build a Casita?`) and **2 tables**. | **Article body is missing** (`0` article headings, `0` tables); jumps straight from `H1` to `H2: Estimate Your ADU Cost in Minutes`. | **high** |
| `/what-makes-imkat-homes-different-adu-builder/` | All (SSR) | `H2: 200+ ADUs Built — And You Can See Every One` | `H2: 250+ ADUs Built — And You Can See Every One` (all other headings, images, and end boxes match live). | **low** |
| `/reno/what-makes-imkat-homes-different-adu-builder/` | All (SSR) | `H2: 200+ ADUs Built: And You Can See Every One` | `H2: 250+ ADUs Built: And You Can See Every One` (all other headings, images, and end boxes match live). | **low** |
| 20 new Reno guide posts (`content/extra/reno-posts.json`: `/reno/adu-rules-reno-sparks-washoe-county/` … `/reno/check-nevada-licensed-contractor/`) | All (SSR) | `404` (these 20 Nevada/Reno guides do not exist on `imkatconstruction.com`) | `200` (new Reno-only guides built from `RENO_GUIDE_FRAME`). | ok (new Reno guides) |
| All other `107` main posts & `86` Reno WP posts (`193` posts total) | All (SSR) | — | **same as live** — identical `H1`, `H2–H4` headings in order, content image counts, table counts, and end-of-post boxes (`Estimate Your ADU Cost in Minutes`, `More ADU Articles to Guide Your Build`, `Homeowners Love Building With IMKAT.`, `Let’s Build Your Dream ADU Together`, `Frequently Asked Questions About ADUs`). | ok |
