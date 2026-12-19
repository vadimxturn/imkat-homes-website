import { APIError, type CollectionConfig, type Field } from 'payload';
import { canPublish, loggedIn } from '../access/roles';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { projectFile, projectFileFromEdit, projectProblem } from '../contentTypes/projects';

const photoFields: Field[] = [
  { name: 'media', label: 'Upload photo (optional)', type: 'upload', relationTo: 'media' },
  { type: 'row', fields: [{ name: 'url', label: 'Photo URL', type: 'text' }, { name: 'alt', label: 'Alt text', type: 'text' }] },
];

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'site', 'location', 'area', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug', 'location', 'wpPath'],
    description: 'The finished-project pages (content/project-pages/). Publish changes the project page and its cards on the other pages. The search title and description are under SEO Pages.',
  },
  versions: { drafts: true },
  access: { read: loggedIn, update: loggedIn, create: () => false, delete: () => false },
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        if (!canPublish(req)) throw new APIError('Authors save drafts; an editor publishes them.', 403, null, true);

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
    { name: 'key', type: 'text', required: true, unique: true, index: true, admin: { hidden: true } },
    { name: 'site', type: 'select', required: true, options: ['main', 'reno'], admin: { readOnly: true, position: 'sidebar' } },
    { name: 'slug', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'wpPath', label: 'Page', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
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
