import { APIError, type CollectionConfig, type Field } from 'payload';
import { assertCanPublish, siteAccess } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { projectFile, projectFileFromEdit, projectProblem } from '../contentTypes/projects';
import { bySite, noOwnPages, onWebsite, SUPER_ONLY } from '../admin/plain';

const photoFields: Field[] = [
  { name: 'media', label: 'Upload photo (optional)', type: 'upload', relationTo: 'media' },
  { type: 'row', fields: [{ name: 'url', label: 'Photo URL', type: 'text' }, { name: 'alt', label: 'Alt text', type: 'text' }] },
];

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  admin: {
    useAsTitle: 'title',
    group: 'Projects and events',
    defaultColumns: ['title', 'location', 'franchise', '_status'],
    listSearchableFields: ['title', 'slug', 'location', 'wpPath'],
    description: 'Finished projects. Publish changes the project page and its cards on the other pages. Search titles are under SEO.',
    preview: (doc) => onWebsite(doc.wpPath),
    baseFilter: bySite(),
    hidden: noOwnPages,
  },
  versions: { drafts: true },
  access: siteAccess(),
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        assertCanPublish(req, originalDoc);

        const file = projectFile(originalDoc.site, originalDoc.slug);
        const store = contentStore();
        const cur = await store.read(file);
        if (!cur) throw new APIError(`Missing ${file}`, 500, null, true);

        // an uploaded photo takes the place of the address
        for (const photo of [...(data.featuredPhotos ?? []), ...(data.gallery ?? [])] as { media?: unknown; url?: string; alt?: string }[]) {
          if (!photo.media) continue;
          const m = await mediaPhoto(photo.media, req);
          photo.url = m.url;
          if (!photo.alt && m.alt) photo.alt = m.alt;
        }
        const { text, changed } = projectFileFromEdit(cur.text, { ...originalDoc, ...data });
        if (!changed) {
          data.fileSha = cur.sha;
          return data;
        }
        if (cur.sha !== originalDoc.fileSha) throw new APIError(`${file} changed since it was imported. Re-import before editing.`, 409, null, true);
        const problem = projectProblem(cur.text, text);
        if (problem) throw new APIError(problem, 400, null, true);
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await store.write(file, text, cur.sha, `CMS: project ${originalDoc.site}/${originalDoc.slug}, by ${who}`);
        } catch (e) {
          if (e instanceof ConflictError) throw new APIError(`${e.message}. Re-import before editing.`, 409, null, true);
          throw e;
        }
        return data;
      },
    ],
  },
  fields: [
    siteField(SITE_OF.bySite),
    { name: 'key', type: 'text', required: true, unique: true, index: true, admin: { hidden: true } },
    { name: 'site', type: 'select', required: true, options: ['main', 'reno'], admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'slug', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'wpPath', label: 'Page', type: 'text', admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'fileSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'title', type: 'text', required: true },
    { type: 'row', fields: [{ name: 'location', type: 'text' }, { name: 'area', label: 'Area (sq ft)', type: 'text' }, { name: 'bedrooms', type: 'text' }, { name: 'bathrooms', type: 'text' }, { name: 'yearBuilt', type: 'text' }, { name: 'style', type: 'text' }] },
    { name: 'descriptionHtml', label: 'Project details', type: 'textarea', admin: { rows: 5 } },
    { name: 'highlightTitle', type: 'text' },
    { name: 'highlightsHtml', label: 'Highlight text', type: 'textarea', admin: { rows: 5 } },
    { type: 'row', fields: [{ name: 'videoUrl', label: 'Video (YouTube address)', type: 'text' }, { name: 'videoCover', label: 'Video cover photo URL', type: 'text' }, { name: 'tour3dUrl', label: '3D tour link', type: 'text', admin: { description: 'Empty: the button is hidden' } }] },
    { name: 'featuredPhotos', label: 'Top photos', type: 'array', admin: { initCollapsed: true, description: 'The first is the main photo, also on the project cards. Replace or reorder; the number stays the same.' }, fields: photoFields },
    { name: 'gallery', type: 'array', admin: { initCollapsed: true, description: 'The gallery under the highlights: add, remove, reorder.' }, fields: photoFields },
  ],
};
