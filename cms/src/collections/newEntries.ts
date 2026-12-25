// "Create new" for projects and events (CMS11): who may create, the address, and the first Publish, which writes the
// entry's own file. After that it is edited like the others.
import { APIError, type CollectionBeforeValidateHook, type Field, type PayloadRequest, type TextField } from 'payload';
import { assertCanPublish, editOwnSites, isSuper, roleOf, siteAccess, sitesOf } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { pickedSite } from '../admin/plain';
import { ConflictError, contentStore } from '../cityPages/store';
import { addressTaken, pathOf, slugFrom, slugProblem, type Kind } from '../contentTypes/newEntry';

type Obj = Record<string, any>;
const refuse = (why: string, status = 400) => new APIError(why, status, null, true);
/** Office sites show the main site's projects and events, so new ones belong to the main site or Reno */
const mayCreate = (req: PayloadRequest) => isSuper(req) || (roleOf(req) === 'franchise_admin' && sitesOf(req).includes('reno'));

/** Like the other collections, but new entries can be made, and a draft that was never on the website deleted */
export const createAccess = () => ({
  ...siteAccess(),
  create: ({ req }: { req: PayloadRequest }) => mayCreate(req),
  delete: async (args: Parameters<typeof editOwnSites>[0]) => {
    const own = await editOwnSites(args);
    const draft = { fileSha: { exists: false } };
    return own === true ? draft : own && { and: [own, draft] };
  },
});

/** On the website: its file is written or was imported */
export const isPublished = (doc: Obj | undefined | null) => Boolean(doc?.fileSha);

/** The address of an entry that is not on the website yet, checked on every save; a published one keeps its own */
export const newEntryAddress =
  (collection: 'projects' | 'events', kind: Kind, fileOf: (site: string, slug: string) => string): CollectionBeforeValidateHook =>
  async ({ data, originalDoc, req, context }) => {
    if (!data || context.importing) return data;
    // also when an older version is restored: it stays the entry of its file
    if (isPublished(originalDoc)) return { ...data, ...Object.fromEntries(['key', 'site', 'slug', 'wpPath', 'fileSha', 'created'].map((k) => [k, originalDoc[k]])) };
    const site = originalDoc?.id ? originalDoc.site : (data.site ?? (isSuper(req) ? 'main' : 'reno'));
    if (site !== 'main' && site !== 'reno') throw refuse('Pick the site: the main site or Reno.');
    assertCanPublish(req, { franchise: site });
    const slug = String(data.slug ?? originalDoc?.slug ?? '').trim() || slugFrom(data.title ?? originalDoc?.title);
    const wrong = slugProblem(slug);
    if (wrong) throw refuse(wrong);
    const key = `${site}:${slug}`;
    const path = pathOf(kind, site, slug);
    const same = await req.payload.find({ collection, where: { key: { equals: key } }, limit: 2, depth: 0, draft: true, overrideAccess: true, req });
    if (same.docs.some((d) => d.id !== originalDoc?.id)) throw refuse(`${path} is already used by another ${kind} in the CMS. Pick another address.`);
    const taken = await addressTaken(contentStore(), path, fileOf(site, slug));
    if (taken) throw refuse(taken);
    // nobody sets these by hand
    return { ...data, site, slug, key, wpPath: path, fileSha: undefined, created: undefined };
  };

/** The first Publish: writes the file and returns its id */
export async function publishNew(kind: Kind, req: PayloadRequest, doc: Obj, file: string, text: string): Promise<string> {
  assertCanPublish(req, { franchise: doc.site });
  const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
  try {
    return await contentStore().write(file, text, '', `CMS: new ${kind} ${doc.site}/${doc.slug}, by ${who}`);
  } catch (e) {
    if (e instanceof ConflictError) throw refuse(`${doc.wpPath} is already a page of the website. Pick another address.`, 409);
    throw e;
  }
}

/** The read-only "Site" of the lists; empty, and so not shown, before the first save */
const savedSite = siteField(SITE_OF.bySite) as TextField;
const NEW = '/components/SuperOnlyField#NewEntryField';
/** The site, address and hidden keys of an entry */
export const addressFields = (example: string): Field[] => [
  { ...savedSite, admin: { ...savedSite.admin, condition: (data) => Boolean(data?.franchise) } },
  { name: 'key', type: 'text', unique: true, index: true, admin: { hidden: true } },
  {
    name: 'site',
    type: 'select',
    required: true,
    options: [{ label: 'Main site', value: 'main' }, { label: 'Reno', value: 'reno' }],
    defaultValue: ({ req, user }: { req?: PayloadRequest; user?: unknown }) => ((user as Obj | null)?.role !== 'super_admin' || pickedSite(req?.headers?.get('cookie')) === 'reno' ? 'reno' : 'main'),
    // an import has no user, and a saved entry keeps its site
    filterOptions: ({ data, options, req }) => ((data as Obj)?.key || !req.user || isSuper(req) ? options : options.filter((o) => (typeof o === 'string' ? o : o.value) === 'reno')),
    access: { update: () => false },
    admin: { position: 'sidebar', description: 'Where the page is made. Cannot be changed after the first save.', components: { Field: NEW } },
  },
  {
    name: 'slug',
    label: 'Address name',
    type: 'text',
    access: { update: ({ doc }) => !isPublished(doc) },
    admin: { position: 'sidebar', description: `The last part of the page’s address, such as ${example}. Empty: made from the title. Fixed once published.`, components: { Field: NEW } },
  },
  { name: 'wpPath', label: 'Page', type: 'text', admin: { readOnly: true, position: 'sidebar', condition: (data) => Boolean(data?.wpPath), components: { Field: '/components/SuperOnlyField#SuperOnlyField' } } },
  {
    name: 'hidden', label: 'Take off the website', type: 'checkbox',
    admin: { position: 'sidebar', condition: isPublished, description: 'Tick and publish: the page, its cards and its sitemap entry disappear, and its address leads to the list. Everything stays here: untick and publish to put it back.' },
  },
  { name: 'fileSha', type: 'text', admin: { hidden: true } },
  // when it was first published; empty for the pages that came from the old site
  { name: 'created', type: 'text', admin: { hidden: true } },
];

const ownSearch = (data: Obj) => Boolean(data?.created) || !data?.fileSha;
/** The search fields of an entry made here; the others have theirs under Google results (SEO) */
export const searchFields: Field[] = [
  { name: 'searchTitle', label: 'Search title', type: 'text', admin: { condition: ownSearch, description: 'What Google shows as the title, about 60 characters. Empty: made from the title.' } },
  { name: 'searchDescription', label: 'Search description', type: 'textarea', admin: { condition: ownSearch, rows: 2, description: 'What Google shows under it, 50 to 155 characters. Empty: made from the text.' } },
];
