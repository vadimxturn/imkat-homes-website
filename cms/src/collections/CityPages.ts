// The city pages and city lists of the live site (content/city-pages/). Pages come from the files (npm run import);
// Publish writes the edited page back into its file (src/cityPages/store.ts), and the site rebuilds from it.
import { APIError, type CollectionConfig } from 'payload';
import { assertCanPublish, siteAccess } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { cityContentField } from '../cityPages/fields';
import { LAYOUT_LABEL, LAYOUTS, pageName } from '../cityPages/convert';
import { fileFromDoc, readLayout } from '../cityPages/files';
import { resolveMediaUrls } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { bySite, notSuper, onWebsite, SUPER_ONLY } from '../admin/plain';
import { restoreAsDraft } from './restoreAsDraft';

/** Pages the site draws from something else, by the owner's choice (OWNER_DESIGN in the site's lib/content.js) */
const NOT_FROM_CMS = ['/cities/'];

export const CityPages: CollectionConfig = {
  slug: 'city-pages',
  dbName: 'city',
  labels: { singular: 'City page (live copy, not shown)', plural: 'City pages (live copy, not shown)' },
  admin: {
    useAsTitle: 'name',
    group: 'Pages',
    defaultColumns: ['name', 'franchise', '_status', 'updatedAt'],
    listSearchableFields: ['name', 'path'],
    description: 'The city pages as copied from the old website. The website no longer shows them: it shows “City pages”. Changes here do not reach the website.',
    preview: (doc) => onWebsite(doc.path),
    baseFilter: bySite(),
    // nothing here reaches the website: kept for the super admin
    hidden: notSuper,
  },
  versions: { drafts: true, maxPerDoc: 50 },
  access: siteAccess(),
  hooks: restoreAsDraft({
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        assertCanPublish(req, originalDoc);
        if (NOT_FROM_CMS.includes(originalDoc.path as string)) throw new APIError(`The website does not read ${originalDoc.path} from the CMS: it has its own design, so nothing would change. Ask the developers to change this page.`, 400, null, true);
        const source = (data.source ?? originalDoc.source) as string;
        const content = data.content ?? originalDoc.content;
        await resolveMediaUrls(content, req);
        const { text, changed } = await fileFromDoc({ source, layout: originalDoc.layout, content });
        if (!changed.length) return data;
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await contentStore().write(originalDoc.file, text, originalDoc.fileSha, `CMS: ${originalDoc.path} (${changed.join(', ')}), by ${who}`);
        } catch (e) {
          if (e instanceof ConflictError) throw new APIError(`${e.message}. Run the import to load the new version, then make the change again.`, 409, null, true);
          throw e;
        }
        data.source = text;
        data.name = pageName(JSON.parse(text), await readLayout(originalDoc.layout));
        req.payload.logger.info(`published ${originalDoc.path}: ${changed.join(', ')}`);
        return data;
      },
    ],
  }),
  fields: [
    siteField(SITE_OF.byPath),
    {
      type: 'collapsible',
      label: 'The website does not read this page from the CMS',
      admin: { condition: (data) => NOT_FROM_CMS.includes(data?.path), description: 'It has its own design, chosen by the owner. Changes here do not reach the website and cannot be published.' },
      fields: [],
    },
    { name: 'name', type: 'text', required: true, admin: { readOnly: true } },
    { name: 'path', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'layout', type: 'select', required: true, options: LAYOUTS.map((l) => ({ label: LAYOUT_LABEL[l] ?? l, value: l })), admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'file', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    // the file as last imported or published, and its git id: what Publish changes, and how it sees a newer file
    { name: 'fileSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'source', type: 'textarea', required: true, admin: { hidden: true } },
    cityContentField,
  ],
};
