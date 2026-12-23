# Handover: where the rebuild stands and how to continue

Written December 15, 2026 by session B for whoever continues the rebuild next (a new session or another tool). Read
this whole page once before you change anything. It takes 10 minutes and saves hours.

## 1. First, every time

1. `git fetch`, then read the newest board: `git show origin/main:HANDOFF.md`. Follow `CLAUDE.md` (the repo rules).
2. **Never edit files listed as LOCKED by another session**, and never touch session A's files (see 3). If your task needs
   one, do the rest and say so.
3. Before you start a task, add a row for it to `HANDOFF.md` (your own section, mark it In progress, list the files you
   lock). Commit and push that row first, so other sessions see it.
4. Pull before you push. Never force-push. Never resolve a conflict by dropping another session's change.
5. When the task is pushed and checked live, mark the row Done (that unlocks its files).

On the board, call yourself a session (for example "session D"), not by the name of a tool.

## 2. The project in one minute

- Website of IMKAT Homes (ADU builder). Live preview: https://imkat-homes-website.vercel.app. Every push to `main`
  deploys there on Vercel.
- Next.js 15 (App Router) + React 19 + TypeScript 5.9 (strict, JavaScript still allowed). `trailingSlash: true`.
- Six sites in one project: the main site at `/`, the Reno site at `/reno/`, and four local office sites `/sacramento/`,
  `/san-jose/`, `/bay-area/` and `/walnut-creek/`. The owner calls the office sites the **"multi-site"**.
- Every page is drawn by components from data (`components/WpPage.tsx` picks the template; page records in
  `content/wp/pages.json` and `pages-reno.json`). Projects, models and blog posts have no stored HTML any more: what an
  editor changes is in `content/project-pages/`, `model-pages/` and `blog-posts/`, the rest in `content/page-copies/`
  (`types/pageCopy.ts`). The HTML left in `content/wp/html/` (one-off pages, events) is read by the office sites,
  for page descriptions and by the extract scripts. The copies of the city pages are gone (git history has them).
- **The rebuild** (`docs/rebuild-plan.md`, read its "Templates" section and the task list) turns each repeated page type
  into a template built from typed data, one type at a time, **behind the same URLs, with the same design, SEO first**.

### Sessions

| Who | Owns | Rule for you |
|-----|------|--------------|
| Session A (the client's cloud Claude, commits as "Claude" or "Vadim") | Design, `content/cities/cities.json`, `content/cities/template.html`, `public/wp/css/custom.css`, `public/wp/js/app.js`, `tools/`, the CMS on branch `cms` (Payload) | Do not edit these. Ask on the board. |
| Session B (wrote this) | The rebuild on `main`: templates, data layer, checks | Paused; you continue its work |

## 3. Set up

```bash
npm install
pip install --user beautifulsoup4 pillow     # for scripts/dom-check.py and screenshot diffs
npm run typecheck                            # must print nothing
npx next build                               # must exit 0
```

If `next build` adds or changes `typescript` or `@types/*` versions in `package.json`, undo that: keep the versions
already in `package.json` (`npm install --no-save --no-package-lock` restores them). Do not commit a `yarn.lock`.

## 4. What is done

| Done | Where |
|------|-------|
| Stages 0 and 1: SEO baseline and checks, screenshots, TypeScript, page renderer split into components, permanent redirects for old office-site articles | commit bdeddbe |
| **City template**: 258 city pages (91 main, 141 office-site, 26 Reno) | `components/templates/CityTemplate.tsx`, `content/templates/city-page.json`, `lib/data/cities.ts`, `components/sections/city/` |
| **Blog post template**: 215 posts (107 main, 87 captured Reno, 20 new Reno articles) | `components/templates/PostTemplate.tsx`, `content/templates/post-page.json`, `lib/data/posts.ts`, `components/sections/post/`; edits and new posts from the CMS: `content/blog-posts/`, `lib/data/postEdits.ts` (`docs/cms.md`, Blog posts) |
| **Project template**: 110 project pages (57 main, 53 Reno) in the live layout (Elementor 7233) | `components/templates/ProjectTemplate.tsx`, `content/templates/project-page.json`, `lib/data/projects.ts`, `components/sections/project/`; values edited in the CMS in `content/project-pages/` |
| **Header from data** (stage 2): top strip, logo, nav, mega-menu panels; read from the captured shells, redrawn and checked at build | `types/header.ts`, `lib/data/header.ts`, `lib/render/header.ts` |
| **Footer from data** (stage 2): read from the captured shells, redrawn and checked at build | `types/footer.ts`, `lib/data/footer.ts`, `lib/render/footer.ts` |
| **Popups from data** (stage 2): the phone menu, and the Elementor popups with every form as typed fields (text, email, phone, choices, steps, upload, hidden ...); read from the captured shells, redrawn and checked at build | `types/form.ts`, `types/elementor.ts`, `lib/data/popups.ts`, `lib/data/elementor.ts`, `lib/render/phoneMenu.ts`, `lib/render/elementor.ts`, `lib/render/form.ts` |
| **Model and event pieces as data**: floor plan photo, plan cards (`lib/data/modelCards.ts`, `lib/render/modelParts.ts`), checked the same way | `types/model.ts`, `types/event.ts` |
| **Project pages fully data**: photos (cover grid, phone slider, gallery), video, plan card and related cards are typed data, not captured HTML. While the captured files are still the source, each piece is drawn again and compared (`lib/html/sameMarkup.ts`): the build stops on any difference | `types/photo.ts`, `types/project.ts`, `lib/data/photos.ts`, `lib/data/projects.ts` (read and check), `lib/render/gallery.ts`, `lib/render/projectParts.ts`, `lib/render/relatedCards.ts` (draw) |
| **Event template**: the 51 single event pages (31 main, 20 Reno) in the live layout (Elementor 1175) | `components/templates/EventTemplate.tsx`, `components/sections/event/` (widgets shared with the city pages, `components/sections/city-live/widgets.tsx`), `lib/data/eventPages.ts`, `types/event.ts`; data in `content/event-pages/` (one file per event, edited in the CMS) and `content/event-layout/` (`shared.json`: what all events show; `pages.json`: photo sizes, host, form titles). After copying an event from live: `node scripts/extract-event-pages.mjs`; until then the new event is drawn from its copy |
| **Client's event template**: the 50 event pages in his own design, and every event made in the CMS | `components/templates/ClientEventTemplate.tsx`, `components/sections/event-client/`, `lib/data/clientEvents.ts`; data in `content/event-pages/` and `content/event-layout/client.json` |
| **Client's package template**: the 8 interior package pages in his own design | `components/templates/ClientPackageTemplate.tsx`, `lib/data/clientPackages.ts`; data in `content/extra/packages.json` |
| **Model template**: 30 model plan pages (15 main, 15 Reno) in the live layout (Elementor 2347) | `components/templates/ModelTemplate.tsx`, `content/templates/model-page.json`, `lib/data/models.ts`, `components/sections/model/` |
| **Package template**: 8 interior package pages (4 main, 4 Reno) in the live layout (Elementor 25011) | `components/templates/PackageTemplate.tsx`, `content/package-pages.json` (text, finishes, title and description), `lib/data/packagePages.ts`, `components/sections/package/` |
| **Blocks shared by event, project, model and package pages** | `components/sections/shared/`: `LiveFaq` (questions in `content/faq/`, each set written once; a set can build on another), `LiveReviews` (`content/reviews-intro.json`), `BuildCta`, `HeroPhoto`. A page type passes only its Elementor ids |
| **Live pages**: 183 service, list, event and landing pages (main, Reno and office versions), 216 written section components, and the client's own sections (`components/sections/client/`, hand-written: edit these directly; types in `types/clientSections.ts`, reader `scripts/livepages/client.py`). Each section is written once and drawn for every page that has it; sections of several page types are in `common/` | `components/templates/LivePageTemplate.tsx`, `components/sections/live/<family>/` and `common/` (written by the tool), `components/sections/live/widgets.tsx`, `lib/data/livePages.ts`, `lib/render/liveBlocks.ts`, `types/livePage.ts`, `types/liveBlocks.ts`; data in `content/live-pages/<family>/` (an office or Reno page holds only what differs from its main page, "like"; drawings once in `icons.json`). **Do not edit the written files**: after a stored copy of one of these pages changes run `python3 scripts/live-pages.py extract`, and `generate` when it asks for it or to add a page type (`scripts/livepages/families.json`, section names in `sections.json`). Until that is run the page shows its old content. A page with something the readers do not know stays drawn from its stored copy; the tool lists those and why. Edits to project and event cards in the CMS still reach these pages |
| **City landing template**: the 14 city ad landing pages (`/stockton/`, `/adu-sacramento/` …, noindex) | `components/templates/LandingTemplate.tsx`, `content/templates/landing-page.json`, `lib/data/landings.ts`, `lib/data/landingBlocks.ts`, `components/sections/landing/`; data in `content/landing/city-pages.json` (each city's own `lines` and `layout` choices). All sections are components; the text the 14 pages share is in `content/landing/shared-blocks.json`. The 4 general and 8 single landing pages are still captured |
| **Office home template**: the home pages of `/sacramento/`, `/bay-area/`, `/walnut-creek/`, `/san-jose/` | `components/templates/OfficeHomeTemplate.tsx`, `content/templates/office-home-page.json`, `lib/data/officeHomes.ts`, `components/sections/office/`. The main home page's own components and data (`content/live-pages/home/home.json`) in the office's words (`text` in `content/franchises/<site>.json`), so a change of the main home page shows here too; the offer, areas and questions are the office's own, from the same file. The other office-site pages still come from `renderLocalPage` |

One Reno post (`/reno/what-is-a-casita/`) has a different layout and stays captured. That is on purpose: the data layer
reads only posts that have the shared layout.

## 5. How a template is built (copy this for the next page type)

```
content/settings/sites.json          business facts per site (phone, licence line, rating, estimate popup link)
content/templates/<type>-page.json   section list per site/layout, with the fixed text ({city}, {quote}… tokens)
types/<type>.ts, types/templates.ts  the typed shape of the data and of every section
lib/data/<type>.ts                   reads the content (captured HTML or JSON), checks it, returns typed objects
lib/templates/<type>Page.ts          loads the section list with lib/templates/load.ts and the REQUIRED fields per section
components/sections/<type>/*.tsx     one component per section
components/templates/<Type>Template.tsx  maps section type → component, builds the context (text tokens, links, polish)
```

Then wire it up:

1. `types/content.ts`: add the type to `PageTemplateRef['type']`.
2. `lib/content.js` `getPage()`: mark the pages it draws (`template: { type, path }`), like `getPost(p, page.id)`.
3. `components/WpPage.tsx`: add the component to `TEMPLATES`.
4. `metadataFor()` in `lib/content.js`: a template page without captured HTML must not call `describe()`.

Helpers you will reuse:

- `components/elementor/Elementor.tsx`: `Container`, `Widget`, `Shortcode`, `Heading`. **Keep Elementor's classes and
  `data-id`s.** The page CSS targets them, and the design must not change.
- `lib/html/elements.ts`: `byDataId`, `byOpening`, `inner`, `attr`, `plain` to read captured HTML safely.
- `components/ui/CapturedHtml.tsx`: shows one captured element without adding a wrapper. Use it only for blocks that are
  not converted yet, such as the reviews wall.
- `lib/data/validate.ts`: `text`, `list`, `record`, `pagePath`. Bad content must **stop the build with the file and
  field name**, never reach a page.
- `lib/text/tokens.ts` (`fillTokens` throws on an unknown token), `lib/render/links.ts` (Reno pages get the `/reno/`
  copy of a link), `lib/renoCopy.js` + `lib/text/nevada.ts` (Nevada wording rules).

Rules the owner asked for: no repeated code, no hardcoded business facts (put them in `sites.json` or the template JSON),
typed and checked data, safe (React escapes text; raw HTML only for captured or rich text), SEO-friendly, fast.

## 6. The check routine (do all of it before every push)

Build the old version (the current `main`) and your new version side by side, then compare:

```bash
S=<any scratch folder outside the repo>
git worktree add --detach $S/old HEAD
git worktree add --detach $S/new HEAD
rsync -a --exclude .next --exclude node_modules --exclude .git ./ $S/new/   # your edits; delete removed files there too
ln -s "$PWD/node_modules" $S/old/node_modules; ln -s "$PWD/node_modules" $S/new/node_modules
(cd $S/old && npx next build) && (cd $S/new && npx next build)
(cd $S/old && npx next start -p 4410 &) ; (cd $S/new && npx next start -p 4411 &)
```

| Check | Command | Must show |
|-------|---------|-----------|
| Page structure of the converted pages | `python3 scripts/dom-check.py http://localhost:4410 http://localhost:4411 paths.txt` | Only differences you intended, and you can name each one |
| Every other page unchanged | `node scripts/html-check.mjs snapshot http://localhost:4410 $S/old.json`, then `node scripts/html-check.mjs compare http://localhost:4411 $S/old.json` | The different count equals the converted pages; no other page. It prints only the first 15, but the count covers all pages |
| SEO | `node scripts/seo-check.mjs compare http://localhost:4411 qa/seo-baseline.json` | **0 critical.** Warnings only for intended text changes |
| Same as live | `python3 scripts/live-check.py compare http://localhost:4411` | **No NEW DRIFT.** The site is a copy of imkatconstruction.com (CLAUDE.md rule 0) |
| Looks the same | `node scripts/screens.mjs http://localhost:4410 old /a/ /b/` and the same with `4411 new`, at 375 and 1280 px (files in `qa/screens/`) | Same page heights; differences only in sliders, animations or map tiles |
| Types | `npm run typecheck` | nothing |

In zsh, give `screens.mjs` the paths literally. zsh does not split an unquoted `$P` into words.

Then commit (message ends with the co-author line the repo uses) and push to `main`. When the deploy is done, check it:

```bash
gh api repos/vadimxturn/imkat-homes-website/commits/<sha>/status --jq .state       # wait for "success"
node scripts/seo-check.mjs compare https://imkat-homes-website.vercel.app qa/seo-baseline.json   # 0 critical
```

If the SEO baseline must change because of an intended change, re-record it from your new build:
`node scripts/seo-check.mjs snapshot http://localhost:4411 qa/seo-baseline.json`, and commit it with the change.

Clean up afterwards: stop only the servers you started, remove the `node_modules` links, `git worktree remove --force`.
Do not touch the other worktrees (`imkat-homes-city-rules`, `-landing`, `-local-sites`, `-photos-phone`, `-reno-blog`).

## 7. Next tasks, in order

0. **First: the F tasks in `HANDOFF.md`**, bringing the ~300 redesigned pages back to the live design (owner, 2026-12-16).
1. Reno service pages (`lib/renoServices.js`): four different main-site layouts in Nevada words, so not one template;
   converting them means converting those four main pages first. City landing pages and office home pages are done;
   the 4 general and 8 single landing pages are one-off pages and stay captured.
2. Stage 2 (header, menu, footer, popups) **only after session A agrees on the board**. It touches their `app.js` and
   `custom.css`.

Waiting on others, do not start:

- **User roles** (CMS, stage 5): the owner is collecting the client's list of roles. The draft is in
  `docs/rebuild-plan.md` ("User roles"). Build nothing until the list arrives. The CMS is session A's.
- Task 11 (flooring for interior Package 3): waiting for the owner's answer.
- Ad and visitor tracking: on hold.

## 8. Hard rules

- **Copy, don't redesign.** Every page must match https://imkatconstruction.com (CLAUDE.md rule 0).

- **SEO first.** Every page keeps its URL, title, description, canonical, single h1, structured data and text, unless
  the change is intended and you say so.
- **Never claim a Nevada contractor licence** on Reno pages. IMKAT holds only the California licence (#1094866). The
  template loader stops the build if Reno template text breaks the Nevada rules. Keep that check.
- Do not invent facts (prices, counts, licences, reviews). The ADU count is "250+" everywhere.
- Never submit forms on the live site, and send no test leads. Test the lead form only with a local receiver.
- Do not add tracking scripts.

## 8b. Styles copied from WordPress (Z3, 2026-12-22)

The stylesheets in `public/wp/` hold only rules that can apply to a page. `scripts/prune-css.py` took the others out: it
keeps a rule when every class in it is on a built page or is written anywhere in the code, the content or the scripts.
- A page copied again from live, or a class typed for the first time in a CMS text, may need a rule that is gone. If
  something looks unstyled, look for the rule in the older file: `git show a8ac269:public/wp/css/global.css`.
- The old WordPress build (`tools/build_all.sh` and its steps) is gone (git history has it). Still here in
  `tools/`: `recapture.py`, `capture_office.py`, `build_cities.py`, `menu_links.py`, `fix_adu_count.py`, `blog_categories.py`,
  `cities_list.py`, `clean_calc.py`, `landing_calc.py`, `estimate_form.py`, `about_story.py`, `process_journey.py`.

## 9. Things that bit us (so they don't bite you)

- **Vercel applies redirects in a different order than `next start`.** After any change to `redirects.mjs`, run the SEO
  compare against the live deployment too.
- `html-check` ignores the build-id comment; `dom-check` ignores `data-rocket-location-hash` (WP Rocket, unused).
- Captured containers may carry `e-lazyloaded`. Template containers leave it out on purpose: the page script adds it near
  the viewport, so phones don't download every background photo at once (`PHOTOS_ON_SCROLL` in `WpPage.tsx`).
- Reno captured HTML goes through `renoCopy` + `fillReviews`. A template's `polish` for Reno must do the same (see
  `PostTemplate.tsx`).
- Old project-card matching by city name in the card HTML was wrong. Match on data fields such as `project-location`.
- The post's top photo is drawn with `fetchPriority="high"`, and React then adds a preload link in `<head>`. That is
  intended and good for speed.

## 10. Files to read first

`CLAUDE.md` → `HANDOFF.md` → `docs/rebuild-plan.md` → this file → `components/templates/PostTemplate.tsx` and
`lib/data/posts.ts`. They are the newest example of the pattern.
