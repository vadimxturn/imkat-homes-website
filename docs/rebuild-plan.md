# Rebuild plan: from captured WordPress HTML to a real Next.js + TypeScript site

Started December 15, 2026 by session B, at the owner's request. Read this before you change code.

## Why

The site looks and works like the live site, but it is not built like a Next.js site:

- 344 pages are WordPress/Elementor HTML saved to `content/wp/html/` (80 MB). `components/WpPage.jsx` loads that text,
  changes it with search-and-replace (`lib/seo.js`, `lib/images.js`, `lib/backgrounds.js`…) and drops it into the page.
- Menus, popups, sliders and forms run on jQuery, slick and a 1,386-line `public/wp/js/app.js` that edits the page after
  it loads, plus a 2,209-line `custom.css` of overrides on top of Elementor's CSS.
- There is one React component and no TypeScript.

That got the site matching the live one quickly, but every change means editing raw HTML or adding another
search-and-replace, and the CMS cannot edit HTML blobs. The goal is a normal Next.js app: typed data, React components for
every section and page type, and no WordPress leftovers. The CMS (Payload, on branch `cms`) then fills those components.

## SEO comes first

The site's value is its rankings. The rebuild must not change what Google sees unless we decide to. For every stage:

1. **Same addresses.** Every URL keeps its path and trailing slash. All 1,780 addresses of the live site keep working
   (`qa/legacy-urls.json`).
2. **Same signals.** Title, description, canonical, robots, `<h1>`, structured data (JSON-LD), sitemap entry, text and
   internal links stay the same. A change is made on purpose, in its own commit, and written down.
3. **Server-rendered.** All text is in the HTML the server sends. Nothing important is drawn only by JavaScript.
4. **No slower pages.** No layout shift, no larger downloads. Photos keep their sizes and lazy loading.
5. **Check before every push:**
   ```bash
   npm run build && npx next start -p 4000      # in another terminal:
   node scripts/seo-check.mjs compare http://localhost:4000
   ```
   It compares every page with `qa/seo-baseline.json` and exits with an error on any critical difference (page gone,
   status, title, canonical, robots, h1, structured data, sitemap, redirect, text shrinking by more than 10%).
   Warnings (description, h2, links, text) are read by a person. When a change is intended, record a new baseline
   **from `main` before the change** and say so in the commit:
   `node scripts/seo-check.mjs snapshot http://localhost:4000`.
6. **Look at it.** Every converted page type is compared with the old one on a phone (375px) and a desktop (1280px).

## How: one page type at a time

No big switch-over. Each stage replaces one part, behind the same URLs, and the site keeps working in between. Old and new
can live side by side: a page type is served by its new React template as soon as it is done, everything else still by
`WpPage`.

Folders for new code:

| Folder | What goes there |
|---|---|
| `types/` | TypeScript types of the content (page, city, model, project, post, event…) |
| `lib/data/` | Typed functions that read content (later: from the CMS) |
| `components/layout/` | Header, footer, menu, page shell |
| `components/sections/` | Page sections: hero, FAQ, reviews, project grid, city rules, call to action… |
| `components/ui/` | Small parts: button, card, accordion, form fields, popup |
| `components/templates/` | One per page type: CityPage, ModelPage, ProjectPage, PostPage… |

Rules: TypeScript (`.ts`/`.tsx`) for all new code, strict mode. Server components by default; `'use client'` only for parts
that need the browser (menu toggle, popup, form, slider). No jQuery in new code. Styles stay in the current CSS files
until stage 4, so nothing looks different.

## Stages

| Stage | What | Who | Status |
|---|---|---|---|
| 0 | Safety net: SEO baseline and compare script, screenshot set, SEO problems found on the way | Session B | Done |
| 1 | TypeScript set-up, content types, folders, page renderer split into components | Session B | Done |
| 2 | Shared layout as components: header, menu, footer, estimate and brochure popups, forms (replaces most of `app.js`) | Session B, **with session A's OK** (it owns `app.js` and `custom.css`) | Not started |
| 3a | City pages (main, office-site and Reno copies: about 350 pages) from one `CityPage` template | Session B, **with session A's OK** (it owns `content/cities/template.html`) | Not started |
| 3b | Local office sites `/sacramento/`, `/bay-area/`, `/walnut-creek/`, `/san-jose/` (84 pages) | Session B | Not started |
| 3c | Blog posts and lists (main and Reno) | Session B | Not started |
| 3d | Model and project pages and their lists | Session A or B, to agree | Not started |
| 3e | Service pages, events, ad landing pages, thank-you pages | To agree | Not started |
| 3f | Home, About, ADU Process and the other single pages | To agree | Not started |
| 4 | Clean-up: remove `content/wp/html/`, the `wp-css` route, jQuery, slick and `app.js`; photos through `next/image`; one stylesheet system | Session B | Not started |
| 5 | CMS: Payload collections fill the new components (merge with `cms`) | Session A and B | Not started |
| 6 | Launch: domain, Search Console, final SEO check against the live site | Owner, session A and B | Not started |

## Templates (how repeated pages are built)

One template per page type. A page is **data + a section list + section components**, nothing else:

| Part | Where | Who changes it |
|------|-------|----------------|
| Business facts: phone, licence, rating figures, estimate popup, site address | `content/settings/sites.json` (typed in `types/site.ts`) | Editor (CMS "Settings") |
| Which sections a page type shows, in which order, and their fixed text and links, per site | `content/templates/<type>.json`, e.g. `city-page.json` (typed in `types/templates.ts`) | Editor (CMS "Templates") |
| Each page's own content | `content/cities/*.json`… read and checked by `lib/data/<type>.ts` into one typed shape (`types/city.ts`) | Editor/author (CMS collections) |
| Markup and design | `components/sections/<type>/*.tsx` and `components/ui/*` | Developer |
| Template | `components/templates/<Type>Template.tsx`: maps each section in the list to its component | Developer |

Built so far: city pages (`CityTemplate`, `city-page.json`), blog posts (`PostTemplate`, `post-page.json`) and project pages (`ProjectTemplate`, `project-page.json`). Blocks used by more than one type are in `components/sections/shared/` (the "Let's Build Your Dream ADU" box, the questions section). Both load
their section list through `lib/templates/load.ts`, which checks every section once. Pages still styled by Elementor
CSS keep its classes and ids, written in one place (`components/elementor/Elementor.tsx`) until that CSS is replaced.

Rules that keep it robust:

- **Nothing is written twice.** Text with `{city}`, `{place}`… tokens; links written once as on the main site (a Reno page
  gets the `/reno/` copy when it exists, `lib/render/links.ts`).
- **Bad content stops the build, it never reaches a page.** Missing field, unknown section, unknown `{token}`, a page
  address that is not one, a city defined twice: each names the file and the field (`lib/data/validate.ts`).
- **Nevada rules are enforced.** Reno template text that the Nevada copy rules would change (a Nevada licence claim, the
  California phone number) stops the build and says what to write (`lib/templates/load.ts`).
- **Safe by default.** React escapes all text; captured HTML only where a piece has not been converted yet
  (`components/ui/CapturedHtml.tsx`); page addresses checked against a strict pattern.
- **Fast.** Every page is static HTML built once; photos get phone-size copies (`components/ui/Img.tsx`), only the hero
  loads first; no extra JavaScript.
- **SEO.** Title, description, canonical and structured data stay in the page record; one `h1` per template; business
  structured data from one function (`lib/schema/business.ts`).

## User roles (for the CMS, stage 5)

The CMS (Payload, `cms` branch) edits the same three layers, so the roles follow them. Planned, to agree with the owner
and session A before it is built:

| Role | Can | Cannot |
|------|-----|--------|
| Admin | Everything, including users and roles | |
| Editor | Edit and publish all pages, templates (section order and fixed text) and settings | Manage users |
| Author | Write and edit pages (cities, posts, events) as drafts | Publish, change templates or settings |
| SEO | Edit titles, descriptions, canonical and redirects on any page | Change page text or design |

Access rules live in Payload's access control per collection and per field, checked on the server; the site itself
stays static and public. Every change is versioned, so a wrong edit can be rolled back.

## Working with session A (the client's Claude)

- The task board (`HANDOFF.md`) says which page type is being converted. That type's files are locked until it is done.
- When a page type is converted, its design changes go into its components, not into `content/wp/html/` or the
  `tools/` scripts. Session B writes in the board which old files no longer matter.
- Merging `main` into `cms`: keep `typescript`, `@types/*` and the `typecheck` script from `main`'s `package.json`.
  `tsconfig.json` replaces `jsconfig.json`; on `cms` add `"@payload-config": ["./payload.config.js"]` to its `paths`.

## Full task list

Session B works through this list top to bottom. ✅ done, ⏳ in progress, ☐ to do.

### Today, December 15

1. ✅ Plan and task list (this file); alert session A on the board
2. ✅ SEO baseline of every page and redirect: `scripts/seo-check.mjs`, `qa/seo-baseline.json`, `qa/legacy-urls.json`
3. ✅ Screenshot set of key pages at 375 and 1280 px (real phone emulation, whole page): `scripts/screens.mjs`.
   And `scripts/html-check.mjs`: proof that a refactor leaves the HTML of every page exactly as it was
4. ✅ SEO fix: 873 old office-site addresses (`/bay-area/…`, `/sacramento/…`, `/walnut-creek/…`, `/san-jose/…`) send
   a **temporary** redirect (307) to the same article on the main site. Make them permanent (308) so their rankings pass on.
   Done for the article copies and the category pages. Cities without their own page (they open the city list) and old ad
   pages stay temporary on purpose
5. ✅ TypeScript set-up: `tsconfig.json` (strict, JavaScript still allowed), `npm run typecheck`. TypeScript 5.9 (Next.js 15 checks types with it during the build)
6. ✅ Types for the content: `types/content.ts`
7. ✅ To TypeScript, the code that stays in the new site: form reader (`lib/leadBody.ts`), `app/robots.ts`, `app/sitemap.ts`,
   city rules (`lib/cityDetails.ts`). The helpers that only patch WordPress HTML (`lib/seo.js`, `images.js`, `svg.js`,
   `backgrounds.js`, `menu.js`…) are **not** converted: they are deleted in stage 4, so converting them would be wasted work.
   Route files in `app/` stay `.jsx` for now: on `cms` they moved into `app/(site)/`, and renaming them on `main` too would
   give session A merge conflicts. They are converted when `cms` and `main` come together (stage 5)
8. ✅ The page renderer in components: `components/WpPage.tsx` uses `components/layout/PageAssets.tsx`, `SiteChrome.tsx`
   (header, footer), `Popups.tsx` and `components/seo/StructuredData.tsx`. Same HTML on all 877 pages (`html-check`: 0 different).
   The "What You Can Build" section becomes a real component with the city template (stage 3a), where the page around it is
   components too; cutting it out of captured HTML alone would risk the layout
9. ✅ Build, SEO compare (0 critical), pushed

### Next days

10. ☑ Shared titles: 8 event pages (main and Reno copies of the same event, two 500 sq ft open houses) get their own titles; the other shared titles already had one canonical. The SEO check now stops a push when a new shared title appears
11. ☐ Stage 2 proposal to session A: which parts of `app.js` and `custom.css` move into components, in what order
12. ☐ Stage 2: page shell (`<html>`, head, fonts, scripts) as a typed layout component
13. ✅ Stage 2: footer from data (same HTML and classes): `types/footer.ts`, read and checked by `lib/data/footer.ts`, drawn by `lib/render/footer.ts`, for the main, Reno and office-site footers
14. ✅ Stage 2: header and mega menus from data (`types/header.ts`, `lib/data/header.ts`, `lib/render/header.ts`); the header copy WordPress hid at every width is gone. Still to do: the menu and popup script without jQuery (session A's `app.js`)
15. ✅ Stage 2: all popups from data: the phone menu (`PhoneMenu` in `types/header.ts`, `lib/render/phoneMenu.ts`) and the eight Elementor popups with their forms (`types/elementor.ts`, `types/form.ts`, read by `lib/data/elementor.ts`, drawn by `lib/render/elementor.ts` and `lib/render/form.ts`; `lib/data/popups.ts` joins them). The form script (steps, quiz cards, sending) is still session A's `app.js`
16. ☐ Stage 2: lead form API typed and tested with a local receiver (never on the live site)
17. ✅ Stage 3a: all 258 city pages (91 main, 141 office-site, 26 Reno) drawn by one template, `CityTemplate` (see "Templates" below). The three old builders are gone
18. ✅ Stage 3a checked: every other page byte-for-byte unchanged, 167 of 258 city pages unchanged, 0 critical SEO differences, screenshots the same. The 91 main-site pages changed on purpose: map search with the county, the rules checklist says "handle the submittals" (not every place is a city), and project cards chosen by the project's real location (Antelope showed Davis and Rocklin projects as nearby)
18a. ☑ Blog posts: all 215 (main, captured Reno, new Reno articles) drawn by `PostTemplate` from `lib/data/posts.ts`; sections per layout in `content/templates/post-page.json`
18d. ☑ Project pages: all 110 (57 main, 53 Reno) drawn by `ProjectTemplate` from `lib/data/projects.ts`; sections per site in `content/templates/project-page.json`. The main site's cost box, matching homes and own questions come from `projectExtras()` in `lib/buyerPages.js`
18c. ☐ The same for the other repeated pages, one template each: office-site home pages, Reno service pages, models, events, landing pages
18b. ☑ Business facts out of the code: both phone numbers and the licence are read from `content/settings/sites.json` (`license` added) by `lib/renoCopy.js`, `lib/localSites.js`, `components/WpPage.tsx`, the garage conversion page and, through `data-phone`/`data-tel` on `<main>`, `public/wp/js/site-extra.js`. Phone patterns come from `lib/text/phone.ts`
19. ☐ Stage 3b: local office sites on the shared templates
20. ☐ Stage 3c: blog lists (`/blog/`, Reno blog list). The blog post template is done (18a)
21. ☐ Stage 3d–3f: models, projects, services, events, landing pages, single pages
22. ☐ Stage 4: remove WordPress leftovers, `next/image`, CSS clean-up, speed check
23. ☐ Stage 5: CMS on the typed components
24. ☐ Stage 6: launch check

### Found while checking (kept here so they are not lost)

- Ad and visitor tracking (Google Tag Manager, CallRail…) is not on the new site. On hold until the owner decides.
- At launch: set `NEXT_PUBLIC_SITE_URL` in Vercel (see `docs/launch-check.md`).
- Vercel does not always apply redirects in the order `redirects.mjs` lists them: the office catch-all won over the city
  rules there (found December 15, fixed in 5689300 by keeping the catch-all off `cities/`, `city/` and `category/`). So after any
  redirect change, run `seo-check compare` against the **live** deployment too, not only on a local build.
- `/sacramento/city/` and `/bay-area/category/…` used to reach their page in two hops; now one.
