import { APIError, type CollectionConfig } from 'payload';
import { assertCanPublish } from '../access/roles';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { dayEnd, eventFile, eventFileFromEdit, eventFromFile, eventProblem, newEventFile, newEventProblem } from '../contentTypes/events';
import { bySite, noOwnPages, onWebsite } from '../admin/plain';
import { addressFields, createAccess, isPublished, newEntryAddress, publishNew, searchFields } from './newEntries';
import { restoreAsDraft } from './restoreAsDraft';

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'Events' },
  admin: {
    useAsTitle: 'title',
    group: 'Projects and events',
    defaultColumns: ['title', 'date', 'franchise', '_status'],
    listSearchableFields: ['title', 'slug', 'locationName', 'wpPath'],
    description: 'Open houses and seminars. Publish changes the event page and its card on the events list. “Create new” makes a new page: it is on the website about 10 minutes after Publish.',
    preview: (doc) => (isPublished(doc) ? onWebsite(doc.wpPath) : null),
    baseFilter: bySite(),
    hidden: noOwnPages,
  },
  versions: { drafts: true },
  access: createAccess(),
  hooks: restoreAsDraft({
    beforeValidate: [newEntryAddress('events', 'event', eventFile)],
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published') return data;
        if (isPublished(originalDoc)) assertCanPublish(req, originalDoc);

        if (data.heroMedia) {
          const m = await mediaPhoto(data.heroMedia, req);
          data.heroImageUrl = m.url;
          if (!data.heroImageAlt && m.alt) data.heroImageAlt = m.alt;
        }
        if (!isPublished(originalDoc)) {
          const doc = { ...originalDoc, ...data };
          const file = eventFile(doc.site, doc.slug);
          const text = newEventFile(doc.site, doc.slug, doc, new Date().toISOString());
          const problem = newEventProblem(JSON.parse(text));
          if (problem) throw new APIError(problem, 400, null, true);
          if (dayEnd(doc.date.trim())! < new Date()) throw new APIError(`${doc.date} has passed: the website lists only events still to come. Check the date.`, 400, null, true);
          // the values as they are on the page: text typed without tags got its paragraphs, empty search fields are filled
          return { ...data, ...eventFromFile(doc.site, file, text), fileSha: await publishNew('event', req, doc, file, text) };
        }

        const file = eventFile(originalDoc.site, originalDoc.slug);
        const store = contentStore();
        const cur = await store.read(file);
        if (!cur) throw new APIError(`Missing ${file}`, 500, null, true);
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
  }),
  fields: [
    ...addressFields('750-sqft-open-house'),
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
        { name: 'address', label: 'Map address', type: 'text', admin: { description: 'What the map shows, and the place on the event card. A new event without one has no map' } },
      ],
    },
    { name: 'heroMedia', label: 'Upload photo (optional)', type: 'upload', relationTo: 'media' },
    { type: 'row', fields: [{ name: 'heroImageUrl', label: 'Photo URL', type: 'text' }, { name: 'heroImageAlt', label: 'Photo alt text', type: 'text' }] },
    { name: 'introHtml', label: 'Text', type: 'textarea', admin: { description: 'Plain text for a new event, with an empty line between paragraphs. If the text has <tags>, keep them.', rows: 8 } },
    ...searchFields,
  ],
};
