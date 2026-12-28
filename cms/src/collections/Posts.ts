// The blog: every post of the main site and of Reno (docs/cms.md, "Blog"). Copied posts and the Reno guide articles come
// from the files (npm run import:all -- posts); a new post is made here with "Create new" and its file is written on
// Publish. What each kind of post is stored in: contentTypes/posts.ts. The screens' parts: components/PostFields.tsx.
import { createHash, timingSafeEqual } from 'node:crypto';
import { sql, type PostgresAdapter } from '@payloadcms/db-postgres';
import { APIError, type Access, type CollectionConfig, type Endpoint, type Field, type Payload, type PayloadRequest } from 'payload';
import { assertCanPublish, editOwnSites, isSuper, roleOf, siteAccess, sitesOf } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { ConflictError, contentStore, type StoredFile } from '../cityPages/store';
import { mergeValues } from '../contentTypes/mergePublish';
import {
  CATEGORIES_FILE, categoriesOf,
  blogFile, blogPath, guideFilesFromEdit, POST_LABELS, POSTS_FILE, postFileText, postFromFile, postFromGuide, postHtmlFile, postProblem,
  postSeoText, postValues, RESERVED, type PostKind, type PostSite, type PostValues,
} from '../contentTypes/posts';
import { addressTaken as takenByPage, slugFrom } from '../contentTypes/newEntry';
import { SEO_FILES } from '../contentTypes/seoPages';
import { bySite, noOwnPages, onWebsite, SUPER_ONLY } from '../admin/plain';
import { withPreview } from '../preview/withPreview';
import { restoreAsDraft } from './restoreAsDraft';

type Obj = Record<string, any>;
const refuse = (message: string, status = 409) => new APIError(message, status, null, true);

/** Set by the import and the hooks only: a request cannot point an entry at another file */
const fixed = (f: Field): Field => ({ ...f, access: { create: () => false, update: () => false } }) as Field;
/** Only the main site and Reno have a blog of their own */
const mayCreate: Access = ({ req }) => isSuper(req) || (roleOf(req) === 'franchise_admin' && sitesOf(req).includes('reno'));
/** A new post that never reached the website can be deleted; any other is taken off the website instead */
const mayDelete: Access = async (args) => {
  const own = await editOwnSites(args);
  if (!own) return false;
  return { and: [{ kind: { equals: 'new' } }, { fileSha: { exists: false } }, ...(typeof own === 'object' ? [own] : [])] };
};

/** What the website has now for this post, or null for a new post's first publish */
async function siteFiles(kind: PostKind, site: PostSite, slug: string) {
  const store = contentStore();
  const need = async (file: string) => {
    const f = await store.read(file);
    if (!f) throw refuse(`The file of this post is missing (${file}).`, 500);
    return f;
  };
  if (kind === 'guide') {
    const [json, html] = await Promise.all([need(POSTS_FILE), need(postHtmlFile(slug))]);
    const entry = (JSON.parse(json.text) as Obj[]).find((e) => e.id === slug);
    if (!entry) throw refuse(`This article is no longer in ${POSTS_FILE}.`);
    return { json, html, now: postFromGuide(entry, html.text) };
  }
  if (kind === 'new') {
    const file = await need(blogFile(site, slug));
    return { file, now: postFromFile(site, slug, file.text) };
  }
  const [file, seo] = await Promise.all([need(blogFile(site, slug)), need(SEO_FILES[site])]);
  return { file, seo, now: postFromFile(site, slug, file.text, JSON.parse(seo.text)[blogPath(site, slug)]) };
}

/** Whether the website already uses this address */
async function addressTaken(site: PostSite, slug: string): Promise<boolean> {
  const path = blogPath(site, slug);
  if (RESERVED.includes(slug)) return true;
  const store = contentStore();
  // the copied pages, and old addresses that lead to another page
  if (await takenByPage(store, path, blogFile(site, slug))) return true;
  const read = async (file: string) => { const f = await store.read(file); return f ? JSON.parse(f.text) : null; };
  if (site === 'main' && (await store.list('content/franchises')).includes(`content/franchises/${slug}.json`)) return true;
  const [services, guides, moved, ...landing] = await Promise.all(
    ['content/extra/reno-services.json', POSTS_FILE, 'content/landing/redirects.json', 'content/landing/city-pages.json', 'content/landing/general-pages.json', 'content/landing/single-pages.json'].map(read),
  );
  return path in (services ?? {}) || (guides ?? []).some((p: Obj) => p.path === path) || (moved ?? []).some((r: Obj) => r.source === path) || landing.some((l) => (l ?? []).some((p: Obj) => p.path === path));
}

/** Google results (SEO) has its own entry for a copied post: it shows the same texts */
async function sameInSeo(doc: Obj, req: PayloadRequest) {
  const { docs } = await req.payload.find({ collection: 'seo-pages', where: { key: { equals: `${doc.site}:${doc.path}` } }, limit: 1, depth: 0, draft: true, overrideAccess: true, req });
  const s = docs[0];
  if (s && s._status !== 'draft' && (s.title !== doc.title || s.description !== doc.description))
    // a normal save, also when a Restore started it: in a Restore Payload leaves the fields that are not sent empty
    await req.payload.update({ collection: 'seo-pages', id: s.id, data: { title: doc.title, description: doc.description, _status: 'published' }, context: { importing: true, isRestoringVersion: false }, depth: 0, overrideAccess: true, req });
}

// ---- publish on a date (CMS34): a draft with `publishAt` is published by the cron job in cms/vercel.json, through the same
// hook as the Publish button. Not Payload's own schedulePublish: that one can also unpublish (CMS15).

/** Vercel sends this secret with each call of the cron job. Without it nobody can call it, so no date can be set */
const cronSecret = () => (process.env.CRON_SECRET && process.env.CRON_SECRET.length >= 16 ? process.env.CRON_SECRET : null);
const inCalifornia = (at: string | Date) => `${new Date(at).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })} California time`;
const isoTime = (v: unknown): string | null => {
  if (!v) return null;
  const d = new Date(v as string);
  if (Number.isNaN(d.getTime())) throw refuse('The publish date is not a date.', 400);
  return d.toISOString();
};

/** The rules of the date, on every save */
function planPublish(data: Obj, originalDoc: Obj | undefined, req: PayloadRequest) {
  const clear = () => Object.assign(data, { publishAt: null, publishBy: null, publishProblem: null });
  if (req.context.importing) return void (data._status === 'published' && clear());
  // an old version brings its text back, never its date
  if (req.context.isRestoringVersion) return void clear();
  const was = isoTime(originalDoc?.publishAt);
  const at = data.publishAt === undefined ? was : isoTime(data.publishAt);
  if (data._status === 'published') {
    if (at) throw refuse(`Not published. This post is set to be published on ${inCalifornia(at)}. To keep that, press “Save draft”. To publish now, remove the date first.`, 400);
    return void clear();
  }
  // the hook alone writes these two
  data.publishBy = originalDoc?.publishBy ?? null;
  data.publishProblem = originalDoc?.publishProblem ?? null;
  data.publishAt = at;
  if (!at) return void (data.publishBy = null);
  const doc = { ...originalDoc, ...data } as Obj;
  if (doc.hidden) throw refuse('Not saved. Only publishing can be set for a date, not “Take off the website”. Remove the date, or untick the box.', 400);
  if (at === was) return;
  if (!cronSecret()) throw refuse('Not saved. Publishing on a date is switched off in this CMS (CRON_SECRET is not set).', 400);
  assertCanPublish(req, { path: doc.path });
  if (Date.parse(at) <= Date.now()) throw refuse(`Not saved. ${inCalifornia(at)} is in the past. Choose a later time, or remove the date.`, 400);
  Object.assign(data, { publishBy: (req.user as { id: number }).id, publishProblem: null });
}

/** Takes the date off the newest draft, in one statement: of two runs at the same moment only one gets the post. The post
 *  says that it was started until it is published, so a run that is cut off is not tried again and can be seen. */
async function claim(payload: Payload, id: number, at: string, now: string): Promise<boolean> {
  const started = `Publishing was started for ${inCalifornia(at)} and did not finish. Look at the page on the website, then publish again.`;
  const { rows } = await (payload.db as unknown as PostgresAdapter).drizzle.execute(sql`
    UPDATE "_posts_v" SET "version_publish_at" = NULL, "version_publish_problem" = ${started}
    WHERE "parent_id" = ${id} AND "latest" = true AND "version_publish_at" <= ${now}::timestamptz RETURNING "id"`);
  if (!rows.length) return false;
  await (payload.db as unknown as PostgresAdapter).drizzle.execute(sql`UPDATE "posts" SET "publish_at" = NULL, "publish_problem" = ${started} WHERE "id" = ${id}`);
  return true;
}
async function sayWhy(payload: Payload, id: number, why: string) {
  const { drizzle } = payload.db as unknown as PostgresAdapter;
  await drizzle.execute(sql`UPDATE "_posts_v" SET "version_publish_problem" = ${why} WHERE "parent_id" = ${id} AND "latest" = true`);
  await drizzle.execute(sql`UPDATE "posts" SET "publish_problem" = ${why} WHERE "id" = ${id}`);
}

/** Publishes every post whose time has come, each as the user who set the date */
async function publishDue(payload: Payload) {
  const now = new Date().toISOString();
  const { docs } = await payload.find({ collection: 'posts', draft: true, where: { publishAt: { less_than_equal: now } }, sort: 'publishAt', limit: 10, depth: 0, overrideAccess: true });
  const done = { published: 0, refused: 0 };
  for (const doc of docs) {
    const at = doc.publishAt as string;
    if (!(await claim(payload, doc.id, at, now))) continue;
    try {
      const user = doc.publishBy ? await payload.findByID({ collection: 'users', id: doc.publishBy, depth: 0, disableErrors: true, overrideAccess: true }) : null;
      if (!user) throw refuse('The user who set the date is no longer in the CMS.', 403);
      if (doc.hidden) throw refuse('Only publishing can be set for a date, not “Take off the website”.', 400);
      await payload.update({ collection: 'posts', id: doc.id, data: { _status: 'published' }, user: { ...user, collection: 'users' }, overrideAccess: false, depth: 0 });
      done.published++;
    } catch (e) {
      const { status = 500, message } = e as { status?: number; message?: string };
      if (status >= 500) payload.logger.error({ err: e, msg: `Post ${doc.id} was not published on its date` });
      const why = status === 403 ? 'The user who set the date may not publish this post, or is no longer in the CMS.' : status < 500 && message ? message : 'Something went wrong in the CMS. Look at the page on the website, then publish again.';
      await sayWhy(payload, doc.id, `Not published on ${inCalifornia(at)}. ${why.replace(/^Not published[.:,]\s*/, '')}`);
      done.refused++;
    }
  }
  return done;
}

/** GET /api/posts/publish-due, called by the cron job in cms/vercel.json */
const publishDueEndpoint: Endpoint = {
  path: '/publish-due',
  method: 'get',
  handler: async (req) => {
    const secret = cronSecret();
    const hash = (s: string) => createHash('sha256').update(s).digest();
    if (!secret || !timingSafeEqual(hash(req.headers.get('authorization') ?? ''), hash(`Bearer ${secret}`))) return Response.json({ message: 'Not allowed.' }, { status: 401 });
    return Response.json(await publishDue(req.payload), { headers: { 'cache-control': 'no-store' } });
  },
};

const site = siteField(SITE_OF.byPath);
const part = (name: string) => ({ Field: `/components/PostFields#${name}` });

export const Posts: CollectionConfig = withPreview({
  slug: 'posts',
  labels: { singular: 'Post', plural: 'Blog posts' },
  admin: {
    useAsTitle: 'h1',
    group: 'Blog',
    defaultColumns: ['h1', 'category', 'date', 'franchise', '_status'],
    listSearchableFields: ['h1', 'title', 'path', 'tags'],
    description: 'Every blog post. “Create new” makes a post: Publish puts it on the website and in the blog list.',
    preview: (doc) => onWebsite(doc.path),
    baseFilter: bySite(),
    hidden: noOwnPages,
    pagination: { defaultLimit: 25 },
  },
  defaultSort: '-isoDate',
  disableDuplicate: true,
  versions: { drafts: true },
  access: { ...siteAccess(), create: mayCreate, delete: mayDelete },
  endpoints: [publishDueEndpoint],
  hooks: restoreAsDraft({
    beforeValidate: [
      // a new post: its site and address, until it is on the website
      async ({ data, originalDoc, operation, req, context }) => {
        if (context.importing || !data) return data;
        if (operation !== 'create' && (originalDoc?.kind !== 'new' || originalDoc.fileSha)) {
          data.slug = originalDoc?.slug;
          return data;
        }
        const now = { ...originalDoc, ...data } as Obj;
        const site: PostSite = now.site === 'reno' ? 'reno' : 'main';
        if (!isSuper(req) && !(site === 'reno' && roleOf(req) === 'franchise_admin' && sitesOf(req).includes('reno'))) throw refuse('You can add posts only to the blog of your own franchise. Pick Reno under “Blog of”.', 403);
        if (!String(now.h1 ?? '').trim()) throw refuse('Give the post a title first.', 400);
        const slug = slugFrom(String(now.slug || now.h1));
        if (slug.length < 3) throw refuse('The page address needs at least three letters.', 400);
        const path = blogPath(site, slug);
        const { totalDocs } = await req.payload.count({ collection: 'posts', where: { and: [{ path: { equals: path } }, ...(originalDoc?.id ? [{ id: { not_equals: originalDoc.id } }] : [])] }, overrideAccess: true, req });
        if (totalDocs) throw refuse(`There is already a post at ${path}. Change the page address.`, 400);
        Object.assign(data, { kind: 'new', site, slug, path });
        return data;
      },
    ],
    beforeChange: [
      ({ data, originalDoc, req }) => {
        planPublish(data, originalDoc, req);
        return data;
      },
      async ({ data, originalDoc, operation, req, context }) => {
        if (context.importing) return data;
        const doc = { ...originalDoc, ...data } as Obj;
        const date = String(doc.date ?? '');
        if (date && !Number.isNaN(Date.parse(date))) data.isoDate = new Date(`${date} 12:00 UTC`).toISOString().slice(0, 10);
        if (data._status !== 'published') return data;
        assertCanPublish(req, { path: doc.path });
        const kind = doc.kind as PostKind | null;
        if (!kind || (kind !== 'new' && !Array.isArray(doc.body))) throw refuse('This post has to be loaded from the website again first (npm run import:all -- posts).');
        const site = doc.site as PostSite;
        const slug = doc.slug as string;
        const edit = postValues({ ...doc, title: doc.title || doc.h1 });
        const first = kind === 'new' && (operation === 'create' || !originalDoc?.fileSha);

        const categories = categoriesOf((await contentStore().read(CATEGORIES_FILE))?.text);
        let values: PostValues = edit;
        let files: Partial<Record<'file' | 'seo' | 'json' | 'html', StoredFile>> = {};
        let size = { photoWidth: doc.photoWidth as number | null, photoHeight: doc.photoHeight as number | null };
        if (first) {
          if (await addressTaken(site, slug)) throw refuse(`The website already uses ${doc.path}. Change the page address.`, 400);
          const problem = postProblem(kind, doc.path, null, edit, categories);
          if (problem) throw refuse(`Not published. ${problem}`, 400);
        } else {
          const { now, ...read } = await siteFiles(kind, site, slug);
          files = read;
          const loaded = (await req.payload.findByID({ collection: 'posts', id: originalDoc!.id, depth: 0, draft: false, overrideAccess: true, req })) as Obj;
          const current = postValues(now);
          // each value three ways: one changed on the site since it was loaded here is kept, or the publish is refused
          const merged = mergeValues(POST_LABELS, postValues(loaded), edit, current);
          if (merged.clash.length)
            throw refuse(`Not published, someone changed this on the website after it was loaded here: ${merged.clash.map((k) => { const v = current[k as keyof PostValues]; return `${POST_LABELS[k as keyof PostValues]}${typeof v === 'string' ? ` is now “${v}”` : ''}`; }).join('; ')}. Put the website's value in the field and publish, then make your change.`);
          values = merged.values as PostValues;
          if (kind === 'wordpress') values.approved = current.approved;
          if (values.photo !== edit.photo) size = { photoWidth: now.photoWidth, photoHeight: now.photoHeight };
          const problem = postProblem(kind, doc.path, current, values, categories);
          if (problem) throw refuse(`Not published. ${problem}`, 400);
        }

        const store = contentStore();
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        const say = `CMS: ${first ? 'new post ' : ''}${doc.path}`;
        try {
          if (kind === 'guide') {
            const next = guideFilesFromEdit(files.json!.text, files.html!.text, slug, values);
            data.fileSha = files.json!.sha;
            if (next.html !== files.html!.text) await store.write(files.html!.path, next.html, files.html!.sha, `${say} text, by ${who}`);
            if (next.json !== files.json!.text) data.fileSha = await store.write(files.json!.path, next.json, files.json!.sha, `${say}, by ${who}`);
          } else {
            const next = postFileText(files.file?.text ?? null, doc.path, values, size);
            data.fileSha = next.changed ? await store.write(blogFile(site, slug), next.text, files.file?.sha ?? '', `${say}, by ${who}`) : files.file!.sha;
            if (kind === 'wordpress') {
              const seo = postSeoText(files.seo!.text, doc.path, values);
              if (seo.changed) await store.write(files.seo!.path, seo.text, files.seo!.sha, `CMS SEO: ${doc.path}, by ${who}`);
            }
          }
        } catch (e) {
          if (e instanceof ConflictError) throw refuse('Not published: someone published at the same moment. Publish again.');
          throw e;
        }
        Object.assign(data, values, size);
        // on req: the reads above replaced its context
        req.context.postPublished = true;
        return data;
      },
    ],
    afterChange: [
      async ({ doc, req }) => {
        if (req.context.postPublished && doc.kind === 'wordpress') await sameInSeo(doc, req);
        return doc;
      },
    ],
  }),
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Post',
          fields: [
            { name: 'h1', label: 'Title', type: 'text', admin: { description: 'The large title on the page, and on its card in the blog list' } },
            { name: 'photo', type: 'text', admin: { components: part('PostPhoto') } },
            { name: 'body', label: 'Article', type: 'json', admin: { components: part('PostBody') } },
          ],
        },
        {
          label: 'Google',
          fields: [
            { name: 'title', label: 'Google title', type: 'text', admin: { description: 'What Google shows as the title. Empty: the title of the post. Best under 60 characters.' } },
            { name: 'description', label: 'Google description', type: 'textarea', admin: { description: 'One or two sentences, 50 to 160 characters.' } },
            {
              name: 'approved', label: 'Show in search engines', type: 'checkbox', defaultValue: true,
              // a copied post keeps the setting of Google results (SEO)
              admin: { condition: (d) => d?.kind !== 'wordpress' },
            },
          ],
        },
      ],
    },
    // a post made here shows its site in “Blog of”
    { ...site, admin: { ...site.admin, condition: (d) => Boolean(d?.kind) && d.kind !== 'new' } } as Field,
    {
      name: 'site', label: 'Blog of', type: 'select', options: [{ label: 'Main site', value: 'main' }, { label: 'Reno', value: 'reno' }],
      defaultValue: ({ user }: { user: unknown }) => ((user as { role?: string } | null)?.role === 'super_admin' ? 'main' : 'reno'),
      access: { update: () => false },
      admin: { position: 'sidebar', isClearable: false, condition: (d) => !d?.kind || d.kind === 'new', description: 'Cannot be changed after the first save' },
    },
    { name: 'category', type: 'text', admin: { position: 'sidebar', components: part('PostCategory') } },
    {
      name: 'tags', label: 'Tags', type: 'text', hasMany: true,
      hooks: { beforeChange: [({ value }) => (Array.isArray(value) ? [...new Map(value.map((t) => String(t).replace(/\s+/g, ' ').trim()).filter(Boolean).map((t) => [t.toLowerCase(), t])).values()] : value)] },
      admin: { position: 'sidebar', description: 'Only for this list, to search and filter. Never on the website. Press Enter after each tag.' },
    },
    { name: 'date', type: 'text', defaultValue: () => new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Los_Angeles' }), admin: { position: 'sidebar', components: part('PostDate') } },
    { name: 'publishAt', label: 'Publish on a date', type: 'date', index: true, admin: { position: 'sidebar', components: { Field: { path: '/components/PostFields#PostSchedule', clientProps: { on: Boolean(cronSecret()) } } } } },
    fixed({ name: 'publishBy', type: 'number', admin: { hidden: true } }),
    fixed({ name: 'publishProblem', type: 'textarea', admin: { hidden: true } }),
    { name: 'slug', label: 'Page address', type: 'text', index: true, admin: { position: 'sidebar', components: part('PostAddress') } },
    { name: 'hidden', label: 'Take off the website', type: 'checkbox', admin: { position: 'sidebar', condition: (d) => Boolean(d?.fileSha), description: 'Tick and publish: the page, its cards and its sitemap entry disappear, and its address leads to the blog. The post stays here: untick and publish to put it back.' } },
    fixed({ name: 'path', type: 'text', unique: true, index: true, admin: { hidden: true } }),
    fixed({ name: 'kind', type: 'select', options: [{ label: 'Copied from the live site', value: 'wordpress' }, { label: 'Reno guide article', value: 'guide' }, { label: 'Made in the CMS', value: 'new' }], admin: { readOnly: true, position: 'sidebar', condition: (d) => Boolean(d?.kind), components: { Field: SUPER_ONLY } } }),
    { name: 'photoAlt', type: 'text', admin: { hidden: true } },
    { name: 'photoWidth', type: 'number', admin: { hidden: true } },
    { name: 'photoHeight', type: 'number', admin: { hidden: true } },
    fixed({ name: 'isoDate', type: 'text', index: true, admin: { hidden: true } }),
    fixed({ name: 'fileSha', type: 'text', admin: { hidden: true } }),
  ],
});
