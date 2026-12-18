import { APIError, type CollectionConfig } from 'payload';
import { canPublish, isAdmin } from '../access/roles';
import { ConflictError, contentStore } from '../cityPages/store';
import { PROJECT_FILES, listItemFromEdit, updateListJson } from '../contentTypes/cmsLists';

const EDITABLE = ['title', 'location', 'area', 'bedrooms', 'bathrooms', 'yearBuilt', 'style', 'descriptionHtml', 'highlightsHtml', 'videoUrl', 'videoCover', 'tour3dUrl'];

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project (Not Live)', plural: 'Projects (Not Live)' },
  admin: {
    useAsTitle: 'title',
    group: 'Legacy (Not Live)',
    defaultColumns: ['title', 'site', 'location', 'area', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug', 'location', 'wpPath'],
    description: 'NOT LIVE: edits content/cms/import-projects-*.json (legacy card order only; live project pages are drawn from content/wp/html/). Admin-only.',
  },
  versions: { drafts: true },
  access: { read: isAdmin, update: isAdmin, create: () => false, delete: () => false },
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        if (!canPublish(req)) throw new APIError('Authors save drafts; an editor publishes them.', 403, null, true);

        const site = (originalDoc.site === 'reno' ? 'reno' : 'main') as 'main' | 'reno';
        const file = PROJECT_FILES[site];
        const store = contentStore();
        const cur = await store.read(file);
        if (!cur) throw new APIError(`Missing ${file}`, 500, null, true);

        const { text, changed } = updateListJson(cur.text, originalDoc.slug, (orig) => {
          const base = listItemFromEdit(orig, data, EDITABLE);
          if (Array.isArray(data.featuredPhotos)) {
            base.featuredPhotos = data.featuredPhotos.map((p: { url?: string; alt?: string }) => ({ url: p.url ?? '', alt: p.alt ?? '' }));
          }
          if (Array.isArray(data.gallery)) {
            base.gallery = data.gallery.map((p: { url?: string; alt?: string }) => ({ url: p.url ?? '', alt: p.alt ?? '' }));
          }
          return base;
        });

        if (!changed) return data;
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await store.write(file, text, cur.sha, `CMS: project ${site}/${originalDoc.slug}, by ${who}`);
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
    { type: 'row', fields: [{ name: 'location', type: 'text' }, { name: 'area', type: 'text' }, { name: 'bedrooms', type: 'text' }, { name: 'bathrooms', type: 'text' }, { name: 'yearBuilt', type: 'text' }, { name: 'style', type: 'text' }] },
    { name: 'descriptionHtml', type: 'textarea' },
    { name: 'highlightsHtml', type: 'textarea' },
    { type: 'row', fields: [{ name: 'videoUrl', type: 'text' }, { name: 'videoCover', type: 'text' }, { name: 'tour3dUrl', type: 'text' }] },
    { name: 'featuredPhotos', type: 'array', fields: [{ type: 'row', fields: [{ name: 'url', type: 'text' }, { name: 'alt', type: 'text' }] }] },
    { name: 'gallery', type: 'array', fields: [{ type: 'row', fields: [{ name: 'url', type: 'text' }, { name: 'alt', type: 'text' }] }] },
  ],
};
