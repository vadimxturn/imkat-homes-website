import { APIError, type CollectionConfig } from 'payload';
import { canPublishSeo, loggedIn } from '../access/roles';
import { ConflictError, contentStore } from '../cityPages/store';
import { POSTS_FILE, postHtmlFile, postsJsonFromEdit } from '../contentTypes/posts';

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Post', plural: 'Posts' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'path', 'category', 'date', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'path', 'slug'],
    description: 'Reno guide posts (content/extra/reno-posts.json & content/extra/reno-posts/*.html). Publish writes back to the files.',
  },
  versions: { drafts: true },
  access: { read: loggedIn, update: loggedIn, create: () => false, delete: () => false },
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        if (!canPublishSeo(req)) throw new APIError('Authors save drafts; an editor or SEO user publishes them.', 403, null, true);

        const store = contentStore();
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        let photo = data.photo ?? originalDoc.photo;
        let photoAlt = data.photoAlt ?? originalDoc.photoAlt;
        if (data.media && typeof data.media !== 'object') {
          const m = await req.payload.findByID({ collection: 'media', id: data.media, req });
          if (m?.url) {
            photo = m.url;
            data.photo = m.url;
            if (!photoAlt && m.alt) { photoAlt = m.alt; data.photoAlt = m.alt; }
          }
        }

        const currentJson = await store.read(POSTS_FILE);
        if (!currentJson) throw new APIError(`Missing ${POSTS_FILE}`, 500, null, true);
        const { text, changed } = postsJsonFromEdit(currentJson.text, originalDoc.slug, {
          category: data.category ?? originalDoc.category,
          title: data.title ?? originalDoc.title,
          h1: data.h1 ?? originalDoc.h1,
          description: data.description ?? originalDoc.description,
          date: data.date ?? originalDoc.date,
          isoDate: data.isoDate ?? originalDoc.isoDate,
          photo,
          photoAlt,
          approved: data.approved ?? originalDoc.approved,
          sections: data.sections ?? originalDoc.sections,
        });

        try {
          if (changed) {
            data.fileSha = await store.write(POSTS_FILE, text, currentJson.sha, `CMS: ${originalDoc.path}, by ${who}`);
          }
          const nextHtml = (data.articleHtml ?? originalDoc.articleHtml) as string;
          if (nextHtml !== originalDoc.htmlSource) {
            const htmlFile = postHtmlFile(originalDoc.slug);
            data.htmlSha = await store.write(htmlFile, nextHtml, originalDoc.htmlSha, `CMS: ${originalDoc.path} HTML, by ${who}`);
            data.htmlSource = nextHtml;
          }
        } catch (e) {
          if (e instanceof ConflictError) throw new APIError(`${e.message}. Re-import before editing.`, 409, null, true);
          throw e;
        }
        return data;
      },
    ],
  },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'path', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'fileSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'htmlSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'htmlSource', type: 'textarea', required: true, admin: { hidden: true } },
    { type: 'row', fields: [{ name: 'category', type: 'text' }, { name: 'date', type: 'text' }, { name: 'isoDate', type: 'text' }, { name: 'approved', type: 'checkbox' }] },
    { name: 'title', type: 'text', required: true },
    { name: 'h1', type: 'text' },
    { name: 'description', type: 'textarea' },
    { name: 'media', label: 'Upload Photo (optional)', type: 'upload', relationTo: 'media' },
    { type: 'row', fields: [{ name: 'photo', type: 'text' }, { name: 'photoAlt', type: 'text' }] },
    { name: 'sections', type: 'array', fields: [{ type: 'row', fields: [{ name: 'sectionId', type: 'text' }, { name: 'title', type: 'text' }] }] },
    { name: 'articleHtml', type: 'textarea', admin: { description: 'Article HTML body (content/extra/reno-posts/<slug>.html)' } },
  ],
};
