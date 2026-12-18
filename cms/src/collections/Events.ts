import { APIError, type CollectionConfig } from 'payload';
import { canPublish, isAdmin } from '../access/roles';
import { ConflictError, contentStore } from '../cityPages/store';
import { EVENT_FILES, listItemFromEdit, updateListJson } from '../contentTypes/cmsLists';

const EDITABLE = ['title', 'date', 'startTime', 'endTime', 'locationName', 'address', 'introHtml'];

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event (Not Live)', plural: 'Events (Not Live)' },
  admin: {
    useAsTitle: 'title',
    group: 'Legacy (Not Live)',
    defaultColumns: ['title', 'site', 'date', 'locationName', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug', 'locationName', 'wpPath'],
    description: 'NOT LIVE: edits content/cms/import-events-*.json (legacy import only; live event pages are drawn from content/wp/html/). Admin-only.',
  },
  versions: { drafts: true },
  access: { read: isAdmin, update: isAdmin, create: () => false, delete: () => false },
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        if (!canPublish(req)) throw new APIError('Authors save drafts; an editor publishes them.', 403, null, true);

        const site = (originalDoc.site === 'reno' ? 'reno' : 'main') as 'main' | 'reno';
        const file = EVENT_FILES[site];
        const store = contentStore();
        const cur = await store.read(file);
        if (!cur) throw new APIError(`Missing ${file}`, 500, null, true);

        let heroUrl = data.heroImageUrl ?? originalDoc.heroImageUrl;
        let heroAlt = data.heroImageAlt ?? originalDoc.heroImageAlt;
        if (data.heroMedia && typeof data.heroMedia !== 'object') {
          const m = await req.payload.findByID({ collection: 'media', id: data.heroMedia, req });
          if (m?.url) {
            heroUrl = m.url;
            data.heroImageUrl = m.url;
            if (!heroAlt && m.alt) { heroAlt = m.alt; data.heroImageAlt = m.alt; }
          }
        }

        const { text, changed } = updateListJson(cur.text, originalDoc.slug, (orig) => {
          const base = listItemFromEdit(orig, data, EDITABLE);
          base.heroImage = { url: heroUrl ?? orig.heroImage?.url ?? '', alt: heroAlt ?? orig.heroImage?.alt ?? '' };
          return base;
        });

        if (!changed) return data;
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await store.write(file, text, cur.sha, `CMS: event ${site}/${originalDoc.slug}, by ${who}`);
        } catch (e) {
          if (e instanceof ConflictError) throw new APIError(`${e.message}. Re-import before editing.`, 409, null, true);
          throw e;
        }
        return data;
      },
    ],
  },
  fields: [
    { name: 'key', type: 'text', required: true, unique: true, index: true, admin: { hidden: true } },
    { name: 'site', type: 'select', required: true, options: ['main', 'reno'], admin: { readOnly: true, position: 'sidebar' } },
    { name: 'slug', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'wpPath', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
    { name: 'fileSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'title', type: 'text', required: true },
    { type: 'row', fields: [{ name: 'date', type: 'text' }, { name: 'startTime', type: 'text' }, { name: 'endTime', type: 'text' }] },
    { type: 'row', fields: [{ name: 'locationName', type: 'text' }, { name: 'address', type: 'text' }] },
    { name: 'heroMedia', label: 'Upload Hero Photo (optional)', type: 'upload', relationTo: 'media' },
    { type: 'row', fields: [{ name: 'heroImageUrl', type: 'text' }, { name: 'heroImageAlt', type: 'text' }] },
    { name: 'introHtml', type: 'textarea' },
  ],
};
