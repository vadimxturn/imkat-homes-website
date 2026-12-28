# Preview of a draft (CMS28)

An editor sees a saved draft as a page of the website, before Publish. Visitors do not see it: the website, `main` and
GitHub do not change. The button "View on website" is something else: it opens the published page.

## For the editor

1. Press **Save draft**, then **Preview draft**, at the top of the entry.
2. Wait about three minutes. You can leave the page and come back.
3. **Open preview** shows the page. **Copy link** gives the private link, for example for the client.

- It works on **Projects**, **Blog posts** and **Website pages**, also for a new entry that was never published.
- Everybody who has the link can open it, for **24 hours**. Without the link every address of the preview is a 404.
- The whole website can be looked at there, with only this draft in it. The forms send nothing.
- A draft that Publish would refuse gets the same message here.
- One preview is made at a time. If another one is being made, try again in about three minutes.
- After a new Save draft, make a new preview: the old link keeps showing the earlier draft.
- An uploaded photo has a public address as soon as it is uploaded, also before Publish.
- Who may publish an entry may preview it.

## How it works

| Step | Where |
|---|---|
| The Publish hooks run with a store that keeps the files instead of writing them | `captureWrites` in `cms/src/cityPages/store.ts`, `cms/src/preview/files.ts` |
| The files wait in Payload's own table `payload_kv`; the CMS calls the Deploy Hook of the preview project | `cms/src/preview/jobs.ts` |
| The build takes the files (once, with a secret), puts them over `content/`, adds the lock, builds the website | `scripts/preview/build.mjs` |
| The lock: every address needs the signed link or its cookie | `scripts/preview/middleware.ts` |
| The build tells the CMS its address; the CMS shows the link when the lock answers there | `/api/draft-preview` |

- **Never move `scripts/preview/middleware.ts` to the top folder by hand**, and never commit a `middleware.ts` there: it
  would run on every visit of the real website and answer 404. Only the preview's build copies it.
- The link is `?preview=<end>.<signature>`; the signature (HMAC) belongs to one preview and one end time. The lock moves
  it into a cookie at once. Answers are `noindex` and `no-store`.
- Only `content/**/*.json` and `.html` files are taken, checked on both sides: a preview never brings code into a build.
- Without `PREVIEW_SECRET` and `PREVIEW_DEPLOY_HOOK` there is no button, and nothing else changes.
- Without `GITHUB_TOKEN` the preview reads the website's files from the public repository, so it does not need the token.
- Other pages than the draft can be some minutes old: the preview project builds from the copy of the repository
  (`harry-turnxmedia`, branch `upstream`).
- Another screen: wrap its collection in `withPreview` (`cms/src/preview/withPreview.ts`), add its name to `PreviewSlug` in
  `files.ts` and a case to `cms/tests/preview.test.ts`, then run `npx payload generate:importmap`. Its Publish must write
  through `contentStore()`.

## Settings

Set up on 2026-12-28 in the Vercel team Turn Media: project `imkat-draft-preview`, its Deploy Hook `draft-preview`, and the
two settings of the CMS project. The values are only in Vercel.

| Project in Vercel | Setting |
|---|---|
| CMS | `PREVIEW_SECRET` (random, 32 or more characters), `PREVIEW_DEPLOY_HOOK` (address of the hook; treat it as a password) |
| Preview | `PREVIEW_SECRET` (the same), `PREVIEW_CMS_URL` (the address of the CMS) |

The preview project: Build Command `node scripts/preview/build.mjs`; Ignored Build Step
`node scripts/preview/build.mjs --waiting` (a push builds nothing); a Deploy Hook on the branch `upstream`; Vercel
Authentication **off**, because editors have no Vercel account and the lock does its work; commit statuses off. Do **not** set
`LEAD_WEBHOOK_URL` (forms would send real leads) or `NEXT_PUBLIC_SITE_URL` (`robots.txt` would let search engines in).

To end every link at once: change `PREVIEW_SECRET` in both projects and deploy the CMS again; old previews keep the old
secret, so delete their deployments too.

## When it does not work

- **"Preview failed":** open the newest deployment of `imkat-draft-preview` in Vercel; the build log says why, on the lines
  that start with "Preview:".
- **A deployment that is "Canceled"** is normal: after each push the project looks for a waiting preview and stops.
- **The whole CMS answers 500, "error initializing Payload":** too many database connections. Supabase's session pooler
  allows 15, and each running copy of the CMS can hold 10; two deployments in a row are enough. It passed by itself after
  some minutes without requests (2026-12-28). Deploy the CMS once, then wait.

## Tests

`npm test` in `cms/`, or only these: `node tests/run.mjs preview`.
