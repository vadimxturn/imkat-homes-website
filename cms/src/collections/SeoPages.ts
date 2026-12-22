import { APIError, type CollectionConfig, type PayloadRequest } from 'payload';
import { assertCanPublish, editSeoOwnSites, siteAccess } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { mergePublish } from '../contentTypes/mergePublish';
import { SEO_FILES, seoPageFromEntry, seoPagesJsonFromEdit } from '../contentTypes/seoPages';
import { bySite, noOwnPages, onWebsite, SUPER_ONLY } from '../admin/plain';

/** A blog post copied from live shows the same texts on its Google tab */
async function sameInPost(doc: { path: string; title?: string | null; description?: string | null }, req: PayloadRequest) {
  const { docs } = await req.payload.find({ collection: 'posts', where: { and: [{ path: { equals: doc.path } }, { kind: { equals: 'wordpress' } }] }, limit: 1, depth: 0, draft: true, overrideAccess: true, req });
  const p = docs[0];
  if (p && p._status !== 'draft' && (p.title !== doc.title || p.description !== doc.description))
    await req.payload.update({ collection: 'posts', id: p.id, data: { title: doc.title, description: doc.description, _status: 'published' }, context: { importing: true }, depth: 0, overrideAccess: true, req });
}

export const SeoPages: CollectionConfig = {
  slug: 'seo-pages',
  labels: { singular: 'Google result (SEO)', plural: 'Google results (SEO)' },
  admin: {
    useAsTitle: 'path',
    group: 'SEO',
    defaultColumns: ['path', 'title', '_status'],
    listSearchableFields: ['path', 'title', 'description', 'pageId'],
    description: 'What Google shows for each page: the search title and description. Publish puts it on the website.',
    preview: (doc) => onWebsite(doc.path),
    baseFilter: bySite(),
    hidden: noOwnPages,
  },
  versions: { drafts: true },
  access: siteAccess(editSeoOwnSites),
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        assertCanPublish(req, originalDoc, true);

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
        // on req: the reads above replaced its context
        req.context.seoPublished = true;
        return data;
      },
    ],
    afterChange: [
      async ({ doc, req }) => {
        if (req.context.seoPublished) await sameInPost(doc, req);
        return doc;
      },
    ],
  },
  fields: [
    siteField(SITE_OF.byPath),
    { name: 'key', type: 'text', required: true, unique: true, index: true, admin: { hidden: true } },
    { name: 'site', type: 'select', required: true, options: ['main', 'reno'], admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'path', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'pageId', type: 'text', admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'fileSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'title', label: 'Meta Title', type: 'text' },
    { name: 'description', label: 'Meta Description', type: 'textarea', admin: { description: 'At least 50 characters. If it is empty or shorter, the site writes one from the page text.' } },
    { name: 'ogMedia', label: 'Upload OG Image (optional)', type: 'upload', relationTo: 'media' },
    { name: 'ogImage', label: 'OG Image URL', type: 'text' },
    { name: 'robots', label: 'Robots (e.g. follow, index or noindex)', type: 'text' },
  ],
};
