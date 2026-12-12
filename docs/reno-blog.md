# A real blog for Reno

Brief for task C8 on the board (`HANDOFF.md`). Branch `session-c/reno-blog`.

## Why

The Reno blog has 88 articles, and 85 of them never mention Reno or Nevada. They are copies of the California articles: California law, California permits, California prices.
A homeowner in Reno or Sparks reads rules that do not apply to them, and the articles are hidden from Google, so the Reno site gets no visitors from its blog.

**Goal:** 20 articles that are true for Nevada, with an official source for every rule and number.

## Articles

**Step 1 (3), then stop for review:**

| New address | Subject |
|---|---|
| `/reno/adu-rules-reno-sparks-washoe-county/` | Is an ADU allowed on my lot: City of Reno, City of Sparks and unincorporated Washoe County, side by side |
| `/reno/adu-cost-reno/` | What an ADU costs in Reno |
| `/reno/adu-permit-process-reno/` | Getting the permit, step by step |

**Step 2 (9), the rules and the money:** ADU size, height and setback limits; parking; utility connections and fees; wells and septic systems; HOAs and ADUs in Nevada;
renting out an ADU (long-term and short-term rules); property tax after adding an ADU; ways to finance an ADU; turning a garage into an ADU.

**Step 3 (8), planning the build:** building for snow, frost and wind in the Truckee Meadows; wildfire areas; detached or attached; tiny home or ADU; an ADU for aging parents;
how long a build takes; what belongs in a Nevada construction contract; choosing and checking a licensed Nevada contractor.

Choose short addresses for steps 2 and 3 in the same style. Check that each one is free in `content/wp/pages-reno.json`. `/reno/garage-conversion-cost-reno/` already exists: link to it, do not repeat it.

## Facts come first

- Before writing an article, collect its facts in `docs/reno-blog-sources.md`: the statement, the exact page or code section, its wording, and the date you opened it.
- Use official sources: City of Reno, City of Sparks, Washoe County, Carson City, Nevada Revised Statutes, the Nevada State Contractors Board, Truckee Meadows Water Authority, Northern Nevada Public Health, the county assessor.
- **Open the page yourself.** Never write a rule, fee, date or deadline from memory or from a search summary. ADU rules change often, so check that the version you read is in force.
- No official source means the sentence stays out. List the question in the report instead.
- If Reno, Sparks and the county differ, say so. Never present one city's rule as the rule for Nevada.
- Nothing carries over from a California article without a check: no AB, SB or Government Code references, no Title 24, no CSLB, no CalHFA, no JADU rules.

## What not to claim for IMKAT

- The pages show a California licence. **Do not state or suggest a Nevada licence.** The owner still has to confirm the wording.
- No new prices, project counts, review scores, customer stories, offers or guarantees. Use only what the `/reno/` pages already say, and note where it came from.
- For cost, use figures already on the `/reno/` pages, or published figures with a source. If there are neither, explain what drives the cost and give no number.
- This is general information, not legal, tax or financial advice. Say so once in articles about tax, loans, contracts or HOAs.

## Writing

- Plain English for homeowners. Answer the question in the first paragraph. 900 to 1,400 words, and shorter is fine.
- Write each article from its facts. Do not rewrite a California article with the names swapped.
- Two to four links to other `/reno/` pages, plus the official sources. Three to five questions at the end, only ones the article really answers.
- Title up to 60 characters, description 120 to 155.
- Photos: only ones already used on this site. Do not label a California project as a Nevada one.

## How to build it

- Your files: `content/extra/reno-posts.json` (address, title, description, photo, date, questions), `content/extra/reno-posts/<name>.html` (article text only), `lib/renoPosts.js`,
  `docs/reno-blog-sources.md`, `docs/reno-blog-progress.md`.
- Use an existing Reno article, `/reno/adu-construction-contract-checklist/`, as the frame: header, layout, author box, form and footer. Read it when the page renders and replace the heading,
  photo, date, article text, contents list, questions and structured data. If a part is not found, warn during the build. `lib/renoServices.js` shows this approach.
- `lib/content.js`: only the import and adding your pages, as `buildRenoServices` is connected there.
- **Keep every new article `noindex` and out of `/sitemap.xml`** until the owner has approved the text. Make that one switch per article in the JSON (`"approved": false`).
- Do not add them to the blog list. Write down what that needs; session B connects it, and also decides which old articles should lead to the new ones.
- Do not touch `content/wp/`, `public/wp/`, `components/`, `content/cities/`, `content/local/`, `content/landing/`, `redirects.mjs`, `tools/` or the `cms` branch.

## Done means

- `npm run build` passes with no new warnings, and pages that existed before are unchanged.
- Each article returns 200, has one `<h1>`, and contains no California rule, agency or place by mistake: search the page for "California", "Sacramento", "Bay Area", "Title 24", "AB " and "SB ".
- Every rule and number is in the sources file, and the link opens.
- You looked at each article at 375px and 1280px **in a browser**, scrolled to the end: nothing cut off, no empty sections, the form opens. A passing script is not a visual check. Say in the report what you looked at.
- Never send a form on the live site or on Vercel.
- Commit after each article. In `docs/reno-blog-progress.md`, add a row per article: address, checks done, open questions for the owner.
