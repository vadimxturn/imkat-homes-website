import { APIError, type CollectionConfig } from 'payload';
import { assertCanPublish, siteAccess } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { eventFile, eventFileFromEdit, eventProblem } from '../contentTypes/events';
import { bySite, noOwnPages, onWebsite, SUPER_ONLY } from '../admin/plain';

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'Events' },
  admin: {
    useAsTitle: 'title',
    group: 'Projects and events',
    defaultColumns: ['title', 'date', 'franchise', '_status'],
    listSearchableFields: ['title', 'slug', 'locationName', 'wpPath'],
    description: 'Open houses and seminars. Publish changes the event page and its card on the events list. Search titles are under SEO.',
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

        const file = eventFile(originalDoc.site, originalDoc.slug);
        const store = contentStore();
        const cur = await store.read(file);
        if (!cur) throw new APIError(`Missing ${file}`, 500, null, true);

        if (data.heroMedia) {
          const m = await mediaPhoto(data.heroMedia, req);
          data.heroImageUrl = m.url;
          if (!data.heroImageAlt && m.alt) data.heroImageAlt = m.alt;
        }
        const { text, changed } = eventFileFromEdit(cur.text, { ...originalDoc, ...data });
        if (!changed) {
          data.fileSha = cur.sha;
          return data;
        }
        if (cur.sha !== originalDoc.fileSha) throw new APIError(`${file} changed since it was imported. Re-import before editing.`, 409, null, true);
        const problem = eventProblem(cur.text, text);
        if (problem) throw new APIError(problem, 400, null, true);
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await store.write(file, text, cur.sha, `CMS: event ${originalDoc.site}/${originalDoc.slug}, by ${who}`);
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
    {
      type: 'row',
      fields: [
        { name: 'date', type: 'text', admin: { description: 'Like "December 18, 2026"' } },
        { name: 'startTime', type: 'text', admin: { description: 'Like "11:00 am"' } },
        { name: 'endTime', type: 'text', admin: { description: 'Like "4:00 pm"' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'locationName', label: 'Place', type: 'text', admin: { description: 'Shown on the page' } },
        { name: 'address', label: 'Map address', type: 'text', admin: { description: 'What the map shows, and the place on the event card' } },
      ],
    },
    { name: 'heroMedia', label: 'Upload photo (optional)', type: 'upload', relationTo: 'media' },
    { type: 'row', fields: [{ name: 'heroImageUrl', label: 'Photo URL', type: 'text' }, { name: 'heroImageAlt', label: 'Photo alt text', type: 'text' }] },
    { name: 'introHtml', label: 'Text', type: 'textarea', admin: { description: 'HTML as on the live page: keep the tags', rows: 8 } },
  ],
};
