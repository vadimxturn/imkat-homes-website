import { APIError, type CollectionConfig } from 'payload';
import { canPublishSeo, loggedIn } from '../access/roles';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { mergePublish } from '../contentTypes/mergePublish';
import { POSTS_FILE, postFromEntry, postHtmlFile, postsJsonFromEdit } from '../contentTypes/posts';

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
        if (data.media) {
          const m = await mediaPhoto(data.media, req);
          photo = m.url;
          if (!photoAlt && m.alt) photoAlt = m.alt;
        }

        const currentJson = await store.read(POSTS_FILE);
        if (!currentJson) throw new APIError(`Missing ${POSTS_FILE}`, 500, null, true);
        const entry = (JSON.parse(currentJson.text) as { id: string }[]).find((e) => e.id === originalDoc.slug);
        if (!entry) throw new APIError(`${originalDoc.path} is no longer in ${POSTS_FILE}.`, 409, null, true);
        // one file holds every post: a value changed on the site since it was loaded here is kept, not overwritten
        const labels = { category: 'Category', title: 'Title', h1: 'H1', description: 'Description', date: 'Date', isoDate: 'ISO date', photo: 'Photo', photoAlt: 'Photo alt', approved: 'Approved', sections: 'Sections' };
        const merged = await mergePublish(req, 'posts', originalDoc.id, labels, { ...originalDoc, ...data, photo, photoAlt }, postFromEntry(entry, ''));
        const { text, changed } = postsJsonFromEdit(currentJson.text, originalDoc.slug, merged);
        // checked before anything is written: the text and the rest are two files
        if ((data.articleHtml ?? originalDoc.articleHtml) !== originalDoc.htmlSource && (await store.read(postHtmlFile(originalDoc.slug)))?.sha !== originalDoc.htmlSha)
          throw new APIError('The article text changed on the site since it was loaded here. Re-import before editing.', 409, null, true);
        Object.assign(data, merged);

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
