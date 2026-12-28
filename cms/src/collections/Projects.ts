import { APIError, type CollectionConfig, type Field } from 'payload';
import { assertCanPublish } from '../access/roles';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { projectFile, newProjectFile, newProjectProblem, projectFileFromEdit, projectFromFile, projectProblem } from '../contentTypes/projects';
import { bySite, noOwnPages, onWebsite } from '../admin/plain';
import { addressFields, createAccess, isPublished, newEntryAddress, publishNew, searchFields } from './newEntries';
import { withPreview } from '../preview/withPreview';
import { restoreAsDraft } from './restoreAsDraft';

const photoFields: Field[] = [
  { name: 'media', label: 'Upload photo (optional)', type: 'upload', relationTo: 'media' },
  { type: 'row', fields: [{ name: 'url', label: 'Photo URL', type: 'text' }, { name: 'alt', label: 'Alt text', type: 'text' }] },
];

export const Projects: CollectionConfig = withPreview({
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  admin: {
    useAsTitle: 'title',
    group: 'Projects and events',
    defaultColumns: ['title', 'location', 'franchise', '_status'],
    listSearchableFields: ['title', 'slug', 'location', 'wpPath'],
    description: 'Finished projects. Publish changes the project page and its cards on the other pages. “Create new” makes a new page: it is on the website about 10 minutes after Publish.',
    preview: (doc) => (isPublished(doc) ? onWebsite(doc.wpPath) : null),
    baseFilter: bySite(),
    hidden: noOwnPages,
  },
  versions: { drafts: true },
  access: createAccess(),
  hooks: restoreAsDraft({
    beforeValidate: [newEntryAddress('projects', 'project', projectFile)],
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published') return data;
        if (isPublished(originalDoc)) assertCanPublish(req, originalDoc);

        // an uploaded photo takes the place of the address
        for (const photo of [...(data.featuredPhotos ?? []), ...(data.gallery ?? [])] as { media?: unknown; url?: string; alt?: string }[]) {
          if (!photo.media) continue;
          const m = await mediaPhoto(photo.media, req);
          photo.url = m.url;
          if (!photo.alt && m.alt) photo.alt = m.alt;
        }
        if (!isPublished(originalDoc)) {
          const doc = { ...originalDoc, ...data };
          const file = projectFile(doc.site, doc.slug);
          const text = newProjectFile(doc.site, doc.slug, doc, new Date().toISOString());
          const problem = newProjectProblem(JSON.parse(text));
          if (problem) throw new APIError(problem, 400, null, true);
          // the values as they are on the page, with the empty search fields filled; the photos keep their uploads
          const { featuredPhotos: _top, gallery: _gallery, ...values } = projectFromFile(doc.site, file, text);
          return { ...data, ...values, fileSha: await publishNew('project', req, doc, file, text) };
        }

        const file = projectFile(originalDoc.site, originalDoc.slug);
        const store = contentStore();
        const cur = await store.read(file);
        if (!cur) throw new APIError(`Missing ${file}`, 500, null, true);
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
  }),
  fields: [
    ...addressFields('oak-park-adu'),
    { name: 'title', type: 'text', required: true },
    { type: 'row', fields: [{ name: 'location', type: 'text', admin: { description: 'Such as “Davis, CA”' } }, { name: 'area', label: 'Area (sq ft)', type: 'text' }, { name: 'bedrooms', type: 'text' }, { name: 'bathrooms', type: 'text' }, { name: 'yearBuilt', type: 'text' }, { name: 'style', type: 'text' }] },
    { name: 'descriptionHtml', label: 'Project details', type: 'textarea', admin: { rows: 5 } },
    { name: 'highlightTitle', type: 'text' },
    { name: 'highlightsHtml', label: 'Highlight text', type: 'textarea', admin: { rows: 5 } },
    { type: 'row', fields: [{ name: 'videoUrl', label: 'Video (YouTube address)', type: 'text' }, { name: 'videoCover', label: 'Video cover photo URL', type: 'text' }, { name: 'tour3dUrl', label: '3D tour link', type: 'text', admin: { description: 'Empty: the button is hidden' } }] },
    { name: 'featuredPhotos', label: 'Top photos', type: 'array', defaultValue: () => [{}, {}, {}, {}, {}], admin: { initCollapsed: true, description: 'The first is the main photo, also on the project cards. The page shows exactly 5: replace or reorder them.' }, fields: photoFields },
    { name: 'gallery', type: 'array', admin: { initCollapsed: true, description: 'The gallery under the highlights: add, remove, reorder.' }, fields: photoFields },
    ...searchFields,
  ],
});
