import { slugField, imageGroup, seoGroup, wpPathField } from './shared.js';
import { revalidateEntry } from '../lib/revalidate.js';

// Open houses, seminars and other events: /events/<slug>/ (main) or /reno/events/<slug>/
export const Events = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'Events' },
  admin: { useAsTitle: 'title', group: 'Content', defaultColumns: ['title', 'eventDate', 'locationName', '_status'] },
  versions: { drafts: true, maxPerDoc: 25 },
  access: { read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }) },
  hooks: { afterChange: [revalidateEntry('events')], afterDelete: [revalidateEntry('events')] },
  fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'Event name, shown on the events page cards' } },
    { name: 'headline', type: 'text', admin: { description: 'Big heading on the event page (defaults to the name)' } },
    slugField('URL: /events/slug/ (Reno: /reno/events/slug/)'),
    {
      type: 'row',
      fields: [
        { name: 'eventDate', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'MMMM d, yyyy' } } },
        { name: 'startTime', type: 'text', admin: { description: 'e.g. 11:00 am' } },
        { name: 'endTime', type: 'text', admin: { description: 'e.g. 4:00 pm' } },
      ],
    },
    { name: 'locationName', type: 'text', label: 'Location name', admin: { description: 'Shown on the card, e.g. Rancho Cordova or Gratitude Coffee Bar' } },
    { name: 'address', type: 'text', admin: { description: 'Full street address — used for the Google map' } },
    imageGroup('heroImage', 'Main photo'),
    { name: 'intro', type: 'richText', label: 'Description' },
    seoGroup,
    wpPathField,
  ],
};
