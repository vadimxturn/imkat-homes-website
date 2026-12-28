// Franchises (CMS6, docs/cms-franchise-plan.md): one entry per franchise, its id is its name in the address (/fresno/).
// Office franchises are content/franchises/<id>.json (content/local/ until CMS5 moves them); Publish writes the
// settings there. A super admin adds a franchise: Publish copies every page of the chosen franchise into a new file,
// and its pages appear under Franchise pages. Reno has its own pages: its settings are under Site settings.
import { APIError, type CollectionConfig, type PayloadRequest } from 'payload';
import { editOwnFranchises, isSuper, onVersions, readOwnFranchises } from '../access/roles';
import { ConflictError, contentStore, type StoredFile } from '../cityPages/store';
import { mergeValues } from '../contentTypes/mergePublish';
import { bySite, onWebsite, SUPER_ONLY } from '../admin/plain';
import {
  copyFranchise, FRANCHISE_DIR, FRANCHISE_ID, franchiseFile, franchiseJson, LEGACY_DIR, OWN_PAGES, pageFromFile,
  SETTING_LABELS, settingsFromFile, settingsProblem, settingsToFile, fileWithSettings,
} from '../contentTypes/franchises';
import { ownRedirectAt, REDIRECTS_FILE } from '../contentTypes/redirects';
import { restoreAsDraft } from './restoreAsDraft';

type Obj = Record<string, any>;
const onlySuper = ({ req }: { req: PayloadRequest }) => isSuper(req);
/** Top-level addresses of the main site that a franchise must not take */
const RESERVED = ['admin', 'api', 'wp', 'wp-css', 'wp-data', 'wp-svg', 'cities', 'project', 'projects', 'blog', 'events', 'models', 'reno', 'main'];

/** The franchise's file: content/franchises/<id>.json, or content/local/<id>.json while CMS5 has not moved it */
export async function readFranchiseFile(id: string): Promise<StoredFile | null> {
  const store = contentStore();
  return (await store.read(franchiseFile(id))) ?? (await store.read(franchiseFile(id, LEGACY_DIR)));
}

/** Every office franchise with a file, in either folder */
export async function franchiseIds(): Promise<string[]> {
  const store = contentStore();
  const names = [...(await store.list(FRANCHISE_DIR)), ...(await store.list(LEGACY_DIR))]
    .filter((f) => /\/[a-z][a-z0-9-]*\.json$/.test(f))
    .map((f) => f.split('/').pop()!.replace(/\.json$/, ''));
  return [...new Set(names)].sort();
}

async function addFranchise(data: Obj, req: PayloadRequest) {
  if (!isSuper(req)) throw new APIError('Only a super admin adds a franchise.', 403, null, true);
  const id = String(data.id ?? '');
  if (!FRANCHISE_ID.test(id)) throw new APIError('The address name takes lower-case letters, digits and "-", such as fresno or east-bay.', 400, null, true);
  if (RESERVED.includes(id) || OWN_PAGES.includes(id)) throw new APIError(`/${id}/ is already used by the website.`, 400, null, true);
  if (await readFranchiseFile(id)) throw new APIError(`There is already a franchise called ${id}.`, 400, null, true);
  const store = contentStore();
  const prefix = `/${id}/`;
  const used = (p: string) => p === prefix || p.startsWith(prefix);
  for (const f of ['content/wp/pages.json', 'content/extra/pages.json']) {
    const pages = await store.read(f);
    if (pages && Object.keys(JSON.parse(pages.text)).some(used)) throw new APIError(`${prefix} is already a page of the website.`, 400, null, true);
  }
  for (const f of ['content/landing/city-pages.json', 'content/landing/general-pages.json', 'content/landing/single-pages.json']) {
    const list = await store.read(f);
    if (list && (JSON.parse(list.text) as { path?: string }[]).some((e) => e.path && used(e.path))) throw new APIError(`${prefix} is already a page of the website.`, 400, null, true);
  }
  const posts = await store.list('content/blog-posts/main');
  if (posts.some((f) => f.endsWith('.json') && used(`/${f.split('/').pop()!.replace(/\.json$/, '')}/`))) {
    throw new APIError(`${prefix} is already a page of the website.`, 400, null, true);
  }
  const landingRedirects = await store.read('content/landing/redirects.json');
  if (landingRedirects && (JSON.parse(landingRedirects.text) as { source?: string }[]).some((r) => r.source && used(r.source))) {
    throw new APIError(`${prefix} is an old address that redirects to another page.`, 400, null, true);
  }
  const redirects = await store.read('redirects.mjs');
  if (redirects && (redirects.text.includes(`both('${prefix}`) || redirects.text.includes(`source: '${prefix}`))) {
    throw new APIError(`${prefix} is an old address that redirects to another page.`, 400, null, true);
  }
  if (ownRedirectAt((await store.read(REDIRECTS_FILE))?.text, prefix, true)) throw new APIError(`${prefix} is an old address that redirects to another page (see Redirects).`, 400, null, true);
  const values = settingsToFile(data);
  const problem = settingsProblem(values);
  if (problem) throw new APIError(problem, 400, null, true);
  const from = String(data.copyFrom ?? '');
  const source = from && (await readFranchiseFile(from));
  if (!source) throw new APIError('Pick the franchise whose pages and texts the new one starts from.', 400, null, true);

  const file = copyFranchise(JSON.parse(source.text), { id, name: values.name, phone: values.phone, county: values.county, areaServed: values.areaServed, address: values.address, directions: values.directions });
  const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
  try {
    data.fileSha = await store.write(franchiseFile(id), franchiseJson(file), '', `CMS: new franchise ${values.name} (/${id}/), copied from ${from}, by ${who}`);
  } catch (e) {
    if (e instanceof ConflictError) throw new APIError(`There is already a file for ${id}.`, 409, null, true);
    throw e;
  }
  data.file = franchiseFile(id);
  data.kind = 'office';
  data.pageCount = Object.keys(file.pages).length;
  return data;
}

export const Franchises: CollectionConfig = {
  slug: 'franchises',
  labels: { singular: 'Franchise', plural: 'Franchises' },
  admin: {
    useAsTitle: 'name',
    group: 'Settings',
    defaultColumns: ['name', 'phone', 'hidden', '_status'],
    description: 'Phone, address and cities served of each franchise site. A super admin adds a new franchise with “Create new”: its pages are copied from an existing franchise, then edited under Pages.',
    preview: (doc) => onWebsite(`/${doc.id as string}/`),
    baseFilter: bySite('id'),
  },
  versions: { drafts: true },
  access: { read: readOwnFranchises, readVersions: onVersions(readOwnFranchises), update: editOwnFranchises, create: onlySuper, delete: () => false },
  hooks: restoreAsDraft({
    beforeChange: [
      async ({ data, originalDoc, req, context, operation }) => {
        if (context.importing || data._status !== 'published') return data;
        const id = String(originalDoc?.id ?? data.id ?? '');
        if (operation === 'create' || !originalDoc?.fileSha) {
          if (OWN_PAGES.includes(id)) throw new APIError('Reno has its own pages; its settings are under Site settings.', 400, null, true);
          return addFranchise({ ...originalDoc, ...data, id }, req);
        }
        if (originalDoc.kind === 'own') throw new APIError('Reno has its own pages; its settings are under Site settings.', 400, null, true);

        const store = contentStore();
        const cur = await readFranchiseFile(id);
        if (!cur) throw new APIError(`The file of ${id} is missing.`, 500, null, true);
        const loaded = await req.payload.findByID({ collection: 'franchises', id, depth: 0, draft: false, overrideAccess: true, req });
        const { values, clash } = mergeValues(SETTING_LABELS, settingsToFile(loaded), settingsToFile({ ...originalDoc, ...data }), settingsToFile(settingsFromFile(JSON.parse(cur.text))));
        if (clash.length) throw new APIError(`Not published, someone changed this on the website after it was loaded here: ${clash.map((k) => SETTING_LABELS[k]).join(', ')}. Load the franchise again, then make your change.`, 409, null, true);
        const problem = settingsProblem(values);
        if (problem) throw new APIError(problem, 400, null, true);
        Object.assign(data, settingsFromFile(values));
        const { text, changed } = fileWithSettings(cur.text, values);
        if (!changed) return data;
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await store.write(cur.path, text, cur.sha, `CMS: franchise ${id} settings, by ${who}`);
        } catch (e) {
          if (e instanceof ConflictError) throw new APIError('Not published: the franchise file changed on the website. Load it again, then make your change.', 409, null, true);
          throw e;
        }
        return data;
      },
    ],
    afterChange: [
      // a new franchise: its pages, as Franchise pages
      async ({ doc, previousDoc, req, context }) => {
        if (context.importing || doc._status !== 'published' || !doc.fileSha || previousDoc?.fileSha) return doc;
        const cur = await readFranchiseFile(doc.id);
        if (!cur) return doc;
        for (const [path, page] of Object.entries(JSON.parse(cur.text).pages as Obj)) {
          await req.payload.create({ collection: 'franchise-pages', data: { ...pageFromFile(doc.id, path, page), fileSha: cur.sha, _status: 'published' } as never, context: { importing: true }, req, overrideAccess: true });
        }
        return doc;
      },
    ],
  }),
  fields: [
    {
      name: 'id',
      label: 'Address name',
      type: 'text',
      required: true,
      admin: { description: 'The franchise’s address on the website: fresno makes imkatconstruction.com/fresno/. Lower-case letters, digits and “-”. Cannot be changed later.' },
      access: { update: () => false },
    },
    { name: 'name', type: 'text', required: true, admin: { description: 'As written in the texts, such as “Walnut Creek”' } },
    { type: 'row', fields: [{ name: 'phone', type: 'text', required: true, admin: { description: '(916) 702-7802' } }, { name: 'county', type: 'text' }] },
    { name: 'areaServed', label: 'Areas served', type: 'array', fields: [{ name: 'value', label: 'Area', type: 'text', admin: { description: 'Such as “Fresno, CA”' } }] },
    {
      name: 'address',
      type: 'group',
      fields: [
        { name: 'streetAddress', label: 'Street', type: 'text' },
        { type: 'row', fields: [{ name: 'addressLocality', label: 'City', type: 'text' }, { name: 'addressRegion', label: 'State', type: 'text' }, { name: 'postalCode', label: 'ZIP', type: 'text' }] },
        { name: 'addressCountry', label: 'Country', type: 'text', defaultValue: 'US' },
      ],
    },
    { name: 'directions', label: 'Directions link', type: 'text', admin: { description: 'A Google Maps link to the office, if it has one' } },
    {
      name: 'copyFrom',
      label: 'Start from the pages of',
      type: 'relationship',
      relationTo: 'franchises',
      filterOptions: { kind: { equals: 'office' } },
      admin: {
        description: 'A new franchise gets every page of this franchise, with its name, county, phone and addresses replaced. Read the texts afterwards under Franchise pages: local facts stay as they were. Sacramento has 5 pages, Bay Area 29.',
        condition: (data) => !data?.fileSha,
      },
      access: { update: onlySuper },
    },
    { name: 'hidden', type: 'checkbox', admin: { position: 'sidebar', description: 'The website builds no page of a hidden franchise. Its texts stay here.' }, access: { update: onlySuper } },
    { name: 'kind', type: 'select', options: [{ label: 'Office site (pages from the template)', value: 'office' }, { label: 'Own pages (Reno)', value: 'own' }], defaultValue: 'office', admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'pageCount', label: 'Pages', type: 'number', admin: { readOnly: true, position: 'sidebar' } },
    { name: 'file', type: 'text', admin: { readOnly: true, position: 'sidebar', condition: (data) => Boolean(data?.file), components: { Field: SUPER_ONLY } } },
    { name: 'fileSha', type: 'text', admin: { hidden: true } },
  ],
};
