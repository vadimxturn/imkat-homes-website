// Franchise pages (CMS6): the pages of the office franchises, one entry per page, from the franchise's file
// (content/franchises/<id>.json). Each page is a main-site page shown with the franchise's own texts: "Texts" lists
// every main-site line next to the franchise's line. Publish writes the page into the file.
// SEO editors change only the search fields; franchise admins everything of their franchises.
import { APIError, type CollectionConfig, type Field, type PayloadRequest } from 'payload';
import { assertCanPublish, editSeoOwnSites, isSuper, roleOf, siteAccess } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { ConflictError, contentStore } from '../cityPages/store';
import { mergeValues } from '../contentTypes/mergePublish';
import { fileWithoutPage, fileWithPage, PAGE_LABELS, pagePartsFromEdit, pagePartsOfFile, pageProblem, SEO_PARTS } from '../contentTypes/franchises';
import { readFranchiseFile } from './Franchises';
import { bySite, onWebsite, SUPER_ONLY } from '../admin/plain';
import { restoreAsDraft } from './restoreAsDraft';

type Obj = Record<string, any>;
const textsHere = (data: Obj) => !data?.textsElsewhere;
const has = (part: string) => (data: Obj) => textsHere(data) && String(data?.parts ?? '').split(' ').includes(part);
/** Page texts: franchise admins and super admins; SEO editors only read them */
const contentEditor = ({ req }: { req: PayloadRequest }) => ['super_admin', 'franchise_admin'].includes(roleOf(req) ?? '');
const content = (f: Field): Field => ({ ...f, access: { update: contentEditor } } as Field);
const cityLink: Field[] = [{ type: 'row', fields: [{ name: 'name', type: 'text' }, { name: 'href', label: 'Address', type: 'text' }] }];
const who = (req: PayloadRequest) => (req.user as { name?: string } | null)?.name || 'a CMS user';

export const FranchisePages: CollectionConfig = {
  slug: 'franchise-pages',
  labels: { singular: 'Franchise page', plural: 'Franchise pages' },
  admin: {
    useAsTitle: 'path',
    group: 'Pages',
    defaultColumns: ['path', 'title', 'franchise', '_status'],
    listSearchableFields: ['path', 'title'],
    description: 'What Google shows for each office page, and the texts of the office home pages. All other texts are under Website pages.',
    preview: (doc) => onWebsite(doc.path),
    baseFilter: bySite(),
  },
  versions: { drafts: true },
  access: { ...siteAccess(editSeoOwnSites), delete: ({ req }) => isSuper(req) },
  hooks: restoreAsDraft({
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || !originalDoc) return data;
        // Payload drops content fields an SEO editor cannot update during restore; keep the entry's own values
        if (!contentEditor({ req })) {
          const seo = Object.fromEntries([...SEO_PARTS, '_status'].filter((k) => data[k] !== undefined).map((k) => [k, data[k]]));
          data = { ...originalDoc, ...seo };
        }
        if (data._status !== 'published') return data;
        assertCanPublish(req, originalDoc, true);
        const cur = await readFranchiseFile(originalDoc.franchise);
        if (!cur) throw new APIError(`The file of ${originalDoc.franchise} is missing.`, 500, null, true);
        const page = JSON.parse(cur.text).pages?.[originalDoc.path];
        if (!page) throw new APIError(`${originalDoc.path} is no longer in ${cur.path}.`, 409, null, true);

        // one file holds every page of the franchise: a value changed on the site since it was loaded here is kept
        const loaded = await req.payload.findByID({ collection: 'franchise-pages', id: originalDoc.id, depth: 0, draft: false, overrideAccess: true, req });
        // entries loaded before 2026-12-24 still list "canonical", which is no longer edited here: the file keeps its own
        const parts = String(originalDoc.parts ?? '').split(' ').filter((k) => k in PAGE_LABELS);
        const labels = Object.fromEntries(parts.map((k) => [k, PAGE_LABELS[k]]));
        const { values, clash } = mergeValues(labels, pagePartsFromEdit(loaded), pagePartsFromEdit({ ...originalDoc, ...data }), pagePartsOfFile(page));
        if (clash.length) throw new APIError(`Not published, someone changed this on the website after it was loaded here: ${clash.map((k) => labels[k]).join(', ')}. Put the website's text in the field and publish, then make your change.`, 409, null, true);
        const problem = pageProblem(values);
        if (problem) throw new APIError(problem, 400, null, true);
        if (originalDoc.textsElsewhere && parts.some((k) => !SEO_PARTS.includes(k) && JSON.stringify(values[k]) !== JSON.stringify(pagePartsOfFile(page)[k])))
          throw new APIError('The website does not show these texts from here. Change them under Website pages; here only the search title and description.', 400, null, true);
        const { text, changed } = fileWithPage(cur.text, originalDoc.path, values);
        if (!changed) return data;
        try {
          data.fileSha = await contentStore().write(cur.path, text, cur.sha, `CMS: ${originalDoc.path}, by ${who(req)}`);
        } catch (e) {
          if (e instanceof ConflictError) throw new APIError('Not published: someone published another page of this franchise at the same moment. Publish again.', 409, null, true);
          throw e;
        }
        return data;
      },
    ],
    // a super admin removes a page from a franchise: it leaves the file, so the website no longer builds it
    beforeDelete: [
      async ({ id, req }) => {
        const doc = await req.payload.findByID({ collection: 'franchise-pages', id, depth: 0, overrideAccess: true, req });
        const cur = await readFranchiseFile(doc.franchise as string);
        if (!cur || !JSON.parse(cur.text).pages?.[doc.path]) return;
        if (doc.path === `/${doc.franchise}/`) throw new APIError('The home page of a franchise cannot be removed. Hide the franchise instead.', 400, null, true);
        await contentStore().write(cur.path, fileWithoutPage(cur.text, doc.path), cur.sha, `CMS: ${doc.path} removed, by ${who(req)}`);
      },
    ],
  }),
  fields: [
    siteField(SITE_OF.own),
    { name: 'key', type: 'text', required: true, unique: true, index: true, admin: { hidden: true } },
    { name: 'path', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'mainPath', label: 'Main-site page it follows', type: 'text', admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'parts', type: 'text', admin: { hidden: true } },
    // the site draws this page from content/live-pages/: its texts are edited under Website pages, here only the search fields
    { name: 'textsElsewhere', type: 'checkbox', defaultValue: false, access: { update: () => false }, admin: { hidden: true } },
    { name: 'fileSha', type: 'text', admin: { hidden: true } },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Search (SEO)',
          fields: [
            { name: 'title', label: 'Search title', type: 'text' },
            { name: 'description', label: 'Search description', type: 'textarea' },
            { name: 'robots', type: 'text' },
          ],
        },
        {
          label: 'Texts',
          admin: { condition: textsHere },
          description: 'Left: the line on the main-site page. Right: what this franchise shows instead. An empty line removes it.',
          fields: [
            content({
              name: 'lines',
              label: false,
              type: 'array',
              admin: { initCollapsed: false, condition: textsHere },
              fields: [
                { name: 'from', label: 'Main site', type: 'textarea', admin: { readOnly: true } },
                { name: 'to', label: 'This franchise', type: 'textarea', admin: { condition: (_, row) => !row?.isList } },
                { name: 'list', label: 'This franchise (one per place the line appears)', type: 'array', admin: { condition: (_, row) => Boolean(row?.isList) }, fields: [{ name: 'value', type: 'textarea' }] },
                { name: 'isList', type: 'checkbox', admin: { hidden: true } },
              ],
            }),
          ],
        },
        {
          label: 'Sections',
          admin: { condition: textsHere },
          fields: [
            content({ name: 'offer', type: 'group', admin: { condition: has('offer') }, fields: [{ type: 'row', fields: [{ name: 'eyebrow', type: 'text' }, { name: 'cta', label: 'Button', type: 'text' }] }, { name: 'title', type: 'text' }, { name: 'text', type: 'textarea' }] }),
            content({ name: 'faqHead', label: 'FAQ heading', type: 'group', admin: { condition: has('faqHead') }, fields: [{ name: 'title', type: 'text' }, { name: 'text', type: 'textarea' }] }),
            content({ name: 'faq', label: 'Questions', type: 'array', admin: { condition: has('faq') }, fields: [{ name: 'q', label: 'Question', type: 'text' }, { name: 'a', label: 'Answer (HTML)', type: 'textarea' }] }),
            content({ name: 'areasHead', label: 'Areas heading', type: 'group', admin: { condition: has('areasHead') }, fields: [{ name: 'title', type: 'text' }, { name: 'text', type: 'textarea' }] }),
            content({ name: 'cities', label: 'Cities', type: 'array', admin: { condition: has('cities') }, fields: cityLink }),
            content({ name: 'regions', label: 'Regions', type: 'array', admin: { condition: has('regions') }, fields: [{ name: 'title', type: 'text' }, { name: 'cities', type: 'array', fields: cityLink }] }),
            content({ name: 'cityCards', label: 'City cards', type: 'array', admin: { condition: has('cityCards') }, fields: [{ name: 'name', type: 'text' }, { name: 'text', type: 'textarea' }] }),
          ],
        },
      ],
    },
  ],
};
