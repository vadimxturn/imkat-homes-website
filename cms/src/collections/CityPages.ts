// The city pages and city lists of the live site (content/city-pages/). Pages come from the files (npm run import);
// Publish writes the edited page back into its file (src/cityPages/store.ts), and the site rebuilds from it.
import { APIError, type CollectionConfig, type PayloadRequest } from 'payload';
import { canPublish, loggedIn } from '../access/roles';
import { cityContentField } from '../cityPages/fields';
import { LAYOUT_LABEL, LAYOUTS, pageName } from '../cityPages/convert';
import { fileFromDoc, readLayout } from '../cityPages/files';
import { ConflictError, contentStore } from '../cityPages/store';

async function resolveMediaUrls(node: unknown, req: PayloadRequest): Promise<void> {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) await resolveMediaUrls(item, req);
    return;
  }
  const obj = node as Record<string, unknown>;
  if ('media' in obj && obj.media && typeof obj.media !== 'object') {
    const doc = await req.payload.findByID({ collection: 'media', id: obj.media as number | string, req });
    if (doc?.url) {
      obj.src = doc.url;
      if (!obj.alt && doc.alt) obj.alt = doc.alt;
    }
  } else if ('media' in obj && obj.media && typeof obj.media === 'object') {
    const m = obj.media as { url?: string; alt?: string };
    if (m.url) {
      obj.src = m.url;
      if (!obj.alt && m.alt) obj.alt = m.alt;
    }
  }
  for (const v of Object.values(obj)) {
    if (v && typeof v === 'object') await resolveMediaUrls(v, req);
  }
}

export const CityPages: CollectionConfig = {
  slug: 'city-pages',
  dbName: 'city',
  labels: { singular: 'City page', plural: 'City pages' },
  admin: {
    useAsTitle: 'name',
    group: 'Pages',
    defaultColumns: ['name', 'path', 'layout', '_status', 'updatedAt'],
    listSearchableFields: ['name', 'path'],
    description:
      'The city pages as on imkatconstruction.com. Save keeps a draft; Publish writes the page into the site’s files and the site rebuilds in a few minutes.',
    preview: (doc) => `${process.env.SITE_URL || 'https://imkat-homes-website.vercel.app'}${doc.path as string}`,
  },
  versions: { drafts: true, maxPerDoc: 50 },
  access: { read: loggedIn, update: loggedIn, create: () => false, delete: () => false },
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        if (!canPublish(req)) throw new APIError('Authors save drafts; an editor publishes them.', 403, null, true);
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
  },
  fields: [
    { name: 'name', type: 'text', required: true, admin: { readOnly: true } },
    { name: 'path', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'layout', type: 'select', required: true, options: LAYOUTS.map((l) => ({ label: LAYOUT_LABEL[l] ?? l, value: l })), admin: { readOnly: true, position: 'sidebar' } },
    { name: 'file', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar' } },
    // the file as last imported or published, and its git id: what Publish changes, and how it sees a newer file
    { name: 'fileSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'source', type: 'textarea', required: true, admin: { hidden: true } },
    cityContentField,
  ],
};
