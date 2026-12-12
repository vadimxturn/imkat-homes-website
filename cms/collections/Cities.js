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
      label: 'Hero',
      fields: [
        { name: 'h_hero', type: 'text', label: 'Main heading (H1)', admin: { description: 'Defaults to "ADU Builders in <city>, CA"' } },
        copy('intro', 'Intro', 'Short paragraph under the main heading'),
        { name: 'hero_checks', type: 'array', label: 'Checkmarks', maxRows: 4, admin: { initCollapsed: true }, fields: [{ name: 'text', type: 'text' }] },
      ],
    },
    {
      type: 'collapsible',
      label: 'Sections',
      fields: [
        { name: 'h_trusted', type: 'text', label: 'Why IMKAT heading' },
        copy('trusted', 'Why IMKAT text'),
        { name: 'stats', type: 'array', label: 'Stat cards', maxRows: 4, admin: { initCollapsed: true }, fields: [{ type: 'row', fields: [{ name: 'value', type: 'text' }, { name: 'label', type: 'text' }] }] },
        { name: 'h_options', type: 'text', label: 'ADU options heading' },
        copy('options_lead', 'ADU options intro'),
        { name: 'options', type: 'array', label: 'ADU option cards', admin: { initCollapsed: true }, fields: [{ name: 'title', type: 'text' }, { name: 'text', type: 'textarea' }] },
        { name: 'h_estimate', type: 'text', label: 'Cost heading' },
        copy('estimate', 'Cost text'),
        { name: 'h_rules', type: 'text', label: 'Regulations heading' },
        copy('regulations', 'Regulations text', 'Local rules: size, setbacks, parking, permits'),
        { name: 'h_process', type: 'text', label: 'Process heading' },
        copy('process', 'Process text'),
        copy('projects_text', 'Projects intro'),
        { name: 'h_reasons', type: 'text', label: 'Reasons heading' },
        copy('reasons', 'Reasons text'),
        { name: 'h_cta', type: 'text', label: 'Final call to action heading' },
        copy('cta', 'Final call to action text'),
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'lat', type: 'number', label: 'Map latitude', admin: { step: 0.001, description: 'e.g. 37.958' } },
        { name: 'lng', type: 'number', label: 'Map longitude', admin: { step: 0.001, description: 'e.g. -121.291' } },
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
