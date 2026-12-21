# CMS plan: franchises, three roles, simpler screens (2026-12-21)

Asked by the owner on 2026-12-21. Two Claude sessions share the work:

- **CMS-A**: the session that built the CMS (CMS1 to CMS3). Roles, and franchises inside the CMS.
- **CMS-B**: a second session. Franchises on the website, and the simpler CMS screens.

Rules from `CLAUDE.md` still apply: the existing pages must not change (878 pages identical while nothing is edited),
never a Nevada licence on Reno pages, read `HANDOFF.md` and do not edit LOCKED files. The CMS screens are not the
website, so rule 0 does not apply to them.

## What the owner wants

1. **Three roles**
   - **Super admin**: everything. Users, all franchises, the main site, adding a new franchise.
   - **Franchise admin**: edits and publishes only the franchises given to them. Does not see other franchises,
     the main site or users.
   - **SEO editor**: edits and publishes only SEO fields (search title, description, canonical, robots) of the
     franchises given to them. Can read page text, cannot change it.
2. **Site-wise admin**: every entry in the CMS belongs to one site. A user picks the site at the top and sees only
   that site's pages, projects, events and SEO.
3. **Simpler screens**: today the CMS shows technical fields (file, key, path, layout), long lists and many groups.
   Make it plain for a non-technical user.
4. **Franchise template**: the super admin can add a new franchise from the CMS. Publish creates its pages on the
   website, like the four office sites today.

Sites: `main` (imkatconstruction.com, super admin only) and the five franchises **reno, sacramento, bay-area,
walnut-creek, san-jose**.

## How it is today

- `content/settings/sites.json` knows only `main` and `reno`. Reno is a full copy with its own pages under `/reno/`.
- The four office sites are in `content/local/<site>.json` (phone, area served, page texts). Their pages are the main
  site's pages with the office's text (client's design, `content/client-design.json`).
- The list of offices is written by hand in several places: `lib/localSites.js` (imports), `lib/content.js` (a regex),
  `lib/seo.js` (`HOMES`), `lib/data/sites.ts` (`siteOf`), the sitemap.
- CMS roles today: admin, editor, author, seo (`cms/src/access/roles.ts`). No user is tied to a site.
- The office sites' texts (`content/local/`) are not in the CMS at all.

## Decisions taken by default (the owner can change them)

- Old roles move to new ones: admin → super admin; seo → SEO editor with all five franchises; editor and author →
  franchise admin **with no franchise** until a super admin gives them one. Author (drafts only) goes away.
- A franchise admin cannot add users. Only the super admin does.
- A new franchise lives at `imkatconstruction.com/<slug>/` like the office sites, uses the office template (the client's
  design), and starts with the texts of an existing franchise that the super admin picks, then edits.
- A franchise is never deleted from the CMS, only hidden (its pages leave the site, its data stays).
- Reno keeps its own copied pages. It is a franchise for roles and settings, but its pages are not made from the
  template.
- Licence on a new franchise: only the California licence can be shown. A franchise outside California shows no licence.


## File format shared by CMS5 and CMS6 (fixed 2026-12-21 by CMS-A)

`content/franchises/<id>.json`, one per office franchise, **exactly the shape of `content/local/<id>.json` today**
(`site`, `name`, `phone`, `tel`, `county`, `areaServed`, `address`, `directions`, `pages` with `mainPath`, `title`,
`description`, `canonical`, `robots`, `text`, `faq`, `faqHead`, `areasHead`, `offer`, `cities`, `regions`,
`cityCards`), plus two optional keys:

- `hidden: true`: the site builds no page of this franchise (its data stays). Missing means shown.
- `copiedFrom: "<id>"`: written by **Add franchise**, the franchise its texts were copied from. Only for information.

- The file name is the id and the address: `content/franchises/fresno.json` is `/fresno/`. Ids: lower case letters,
  digits and `-`.
- CMS5 moves the four files from `content/local/` into this folder unchanged (plus nothing else) and builds every file
  it finds there. A new file has every key the four have, its page addresses start with `/<id>/`, and its `mainPath`
  values are main-site pages that exist.
- Reno has no file here: its pages are its own copies, its settings stay in `content/settings/sites.json`.
- The CMS reads `content/franchises/<id>.json` and, while CMS5 is not merged, falls back to `content/local/<id>.json`,
  writing back to the file it read. Add franchise always writes into `content/franchises/`.

## Tasks

Phase 1 runs in parallel. Phase 2 starts when both phase 1 tasks are on `main`.

| # | Task | Who | Files (locked while in progress) | Done when |
|---|------|-----|----------------------------------|-----------|
| CMS4 | **Roles and site scoping.** Roles super admin, franchise admin, SEO editor. Users get a list of sites. Every collection gets a read-only `site` value (from path or key). Access rules: lists and edits only for the user's sites; SEO editor can change only SEO fields; only super admin sees Users, Site settings and the main site. Migration moves the old roles. | CMS-A | `cms/src/access/`, `cms/src/collections/*` (access and hooks only), `cms/src/globals/`, `cms/src/migrations/`, `cms/scripts/` | API test per role: a franchise admin of Reno cannot read or publish a Bay Area entry; an SEO editor cannot change page text; `roundtrip:all` and `check-all` pass |
| CMS5 | **Franchise registry on the website.** One file per franchise, `content/franchises/<id>.json` (name, path, phone, email, address, state, licence shown or not, counties, cities served, pages it has, page texts), made from `sites.json` and `content/local/*.json`. Every hand-written office list reads this folder instead. A new file in the folder builds a new office site with the office template. | CMS-B | `content/franchises/` (new), `content/local/`, `content/settings/sites.json`, `lib/localSites.js`, `lib/data/sites.ts`, `lib/seo.js` (office lists only), `app/sitemap.ts`, `scripts/check-franchises.mjs` (new) | `html-check`: 878 pages identical; `seo-check` and `live-check` no new differences; a test franchise file (not committed) builds its pages with its own name, phone and links, no Nevada licence |
| CMS6 | **Franchises in the CMS.** A Franchises collection that edits `content/franchises/<id>.json` (settings and page texts), scoped by CMS4. Super admin gets **Add franchise**: name, URL slug, phone, email, address, state, cities served, which pages, copy texts from. Checks: slug free, phone format, no Nevada licence. Hide instead of delete. | CMS-A | `cms/src/collections/Franchises.ts` (new), `cms/src/contentTypes/franchises.ts` (new), `cms/scripts/`, `payload.config.ts` (collections list only) | Add a test franchise in a throwaway CMS, publish, build: its pages appear; edit a Walnut Creek text: only that text changes on the site |
| CMS7 | **Simpler CMS screens.** Site picker at the top (only your sites; it filters every list). A home screen with big buttons: Pages, Projects, Events, SEO, Photos, and "Recently changed". Plain group names and order. Technical fields hidden for everyone but the super admin. Fewer list columns. A "View on website" button on each entry. Short help texts. Nothing in the menu that the role cannot use. | CMS-B | `cms/src/components/` (new), `cms/src/admin/` (new), `payload.config.ts` (`admin` block only), the `admin:` part of each collection (not access or hooks) | Screenshots at 1280px for each role; a franchise admin sees only their site; all CMS checks pass |
| CMS8 | **Online steps** after the deploy: the migration runs by itself; `npm run import:all` on the online database; give each existing user a role and sites. | Owner | | Each user can log in and sees only their sites |

Order: CMS4 and CMS5 now. CMS6 needs both. CMS7 needs CMS4 (same collection files). CMS6 and CMS7 can run at the same
time: CMS7 does not touch `Franchises.ts`; CMS-A adds the CMS7 look to Franchises after both are merged.

## For each task

- Add your row as "In progress" in the CMS section of `HANDOFF.md` before you start, "Done" with results at the end.
- Test against a throwaway Postgres and a throwaway copy of the site, never the online database.
- Update `docs/cms.md`.
