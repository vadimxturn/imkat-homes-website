import { APIError, type CollectionConfig } from 'payload';
import { canPublishSeo, loggedIn } from '../access/roles';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { mergePublish } from '../contentTypes/mergePublish';
import { SEO_FILES, seoPageFromEntry, seoPagesJsonFromEdit } from '../contentTypes/seoPages';

export const SeoPages: CollectionConfig = {
  slug: 'seo-pages',
  labels: { singular: 'SEO Page', plural: 'SEO Pages' },
  admin: {
    useAsTitle: 'path',
    group: 'SEO',
    defaultColumns: ['path', 'site', 'title', 'robots', '_status', 'updatedAt'],
    listSearchableFields: ['path', 'title', 'description', 'pageId'],
    description: 'Page SEO metadata (title, meta description, ogImage, robots) in content/wp/pages*.json. Editable by Admin, Editor, and SEO roles.',
  },
  versions: { drafts: true },
  access: {
    read: loggedIn,
    update: ({ req }) => canPublishSeo(req),
    create: () => false,
    delete: () => false,
  },
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        if (!canPublishSeo(req)) throw new APIError('Authors save drafts; an editor or SEO user publishes them.', 403, null, true);

        const site = (originalDoc.site === 'reno' ? 'reno' : 'main') as 'main' | 'reno';
        const file = SEO_FILES[site];
        const store = contentStore();
        const cur = await store.read(file);
        if (!cur) throw new APIError(`Missing ${file}`, 500, null, true);

        let ogImage = (data.ogImage ?? originalDoc.ogImage ?? '') as string;
        if (data.ogMedia) ogImage = (await mediaPhoto(data.ogMedia, req)).url;

        const entry = JSON.parse(cur.text)[originalDoc.path];
        if (!entry) throw new APIError(`${originalDoc.path} is no longer in ${file}.`, 409, null, true);
        // one file holds every page: a value changed on the site since it was loaded here is kept, not overwritten
        const merged = await mergePublish(req, 'seo-pages', originalDoc.id, { title: 'Meta Title', description: 'Meta Description', ogImage: 'OG Image', robots: 'Robots' }, { ...originalDoc, ...data, ogImage }, seoPageFromEntry(site, originalDoc.path, entry));
        Object.assign(data, merged);
        const { text, changed } = seoPagesJsonFromEdit(cur.text, originalDoc.path, merged);
        if (!changed) return data;

        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await store.write(file, text, cur.sha, `CMS SEO: ${originalDoc.path}, by ${who}`);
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
    { name: 'path', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'pageId', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
    { name: 'fileSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'title', label: 'Meta Title', type: 'text' },
    { name: 'description', label: 'Meta Description', type: 'textarea', admin: { description: 'At least 50 characters. If it is empty or shorter, the site writes one from the page text.' } },
    { name: 'ogMedia', label: 'Upload OG Image (optional)', type: 'upload', relationTo: 'media' },
    { name: 'ogImage', label: 'OG Image URL', type: 'text' },
    { name: 'robots', label: 'Robots (e.g. follow, index or noindex)', type: 'text' },
  ],
};
