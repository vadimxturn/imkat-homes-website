import { slugField, imageGroup, seoGroup, wpPathField } from './shared.js';
import { revalidateEntry } from '../lib/revalidate.js';

const copy = (name, label, description) => ({ name, label, type: 'textarea', admin: { description, rows: 4 } });

// City landing pages: /cities/<slug>/. Every page uses the same design; only the copy below changes.
// Use the city name anywhere in the text as plain words (no placeholders needed).
export const Cities = {
  slug: 'cities',
  labels: { singular: 'City page', plural: 'City pages' },
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'county', 'region', '_status'],
    description: 'Each city gets its own page at /cities/slug/. Publish to put it live; unpublish to fall back to the original page.',
  },
  versions: { drafts: true, maxPerDoc: 25 },
  access: { read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }) },
  hooks: { afterChange: [revalidateEntry('cities')], afterDelete: [revalidateEntry('cities')] },
  defaultSort: 'order',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { description: 'City name, e.g. Stockton' } },
        { name: 'county', type: 'text', required: true, admin: { description: 'Without "County", e.g. San Joaquin' } },
        { name: 'region', type: 'text', admin: { description: 'e.g. Greater Sacramento, San Francisco Bay Area' } },
      ],
    },
    slugField('URL: /cities/slug/ — e.g. stockton-adu-builder'),
    imageGroup('heroImage', 'Hero photo'),
    {
      type: 'collapsible',
      label: 'Page copy',
      fields: [
        copy('intro', 'Hero intro', 'Short paragraph under the main heading'),
        copy('trusted', 'Why IMKAT', '"Trusted ADU Builders for <city> Homeowners" section'),
        copy('opt_detached', 'Detached ADU card'),
        copy('opt_attached', 'Attached ADU card'),
        copy('opt_garage', 'Garage conversion card'),
        copy('estimate', 'Cost calculator intro'),
        copy('regulations', 'Regulations', 'Local rules: size, setbacks, parking, permits'),
        copy('process', 'Process intro'),
        copy('reasons', 'Reasons to build'),
        copy('cta', 'Final call to action'),
      ],
    },
    {
      name: 'nearby',
      type: 'relationship',
      relationTo: 'cities',
      hasMany: true,
      admin: { description: 'Nearby city pages, shown as links near the bottom' },
    },
    { name: 'order', type: 'number', admin: { position: 'sidebar', description: 'Sort order in lists' } },
    seoGroup,
    wpPathField,
  ],
};
