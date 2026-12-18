// The CMS fields of the city pages, generated from the live layouts (schema.json, from content/city-pages/layouts/).
// One group per layout (only the page's own is shown), one tab per section, one field per widget.
import type { Field } from 'payload';
import { COUNTER_KEYS, LAYOUTS, LAYOUT_LABEL, layoutKey, sectionsOf, type FieldDef, type Kind } from './convert';

const HTML_NOTE = 'HTML as on the live page: keep the tags (<p>, <strong>, <a>, <span class="city-title">)';
const TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span'];
const label = (name: string) => name.replace(/([a-z])(\d+)$/, '$1 $2').replace(/^./, (c) => c.toUpperCase());

function widgetField(f: FieldDef, at: string): Field {
  const base = { name: f.name, label: label(f.name) };
  const kinds: Partial<Record<Kind, Field>> = {
    text: { ...base, type: 'textarea', admin: { description: HTML_NOTE, rows: 4 } },
    html: { ...base, type: 'code', admin: { language: 'html', description: 'Markup copied from live. Change with care.' } },
    heading: {
      ...base,
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'html', label: 'Heading', type: 'text', admin: { width: '80%' } },
            { name: 'tag', type: 'select', options: TAGS, enumName: `tag_${at}_${f.name}`, admin: { width: '20%', description: 'Only one h1 per page' } },
          ],
        },
      ],
    },
    button: {
      ...base,
      type: 'group',
      fields: [{ type: 'row', fields: [{ name: 'label', type: 'text' }, { name: 'href', label: 'Link', type: 'text', admin: { description: 'Empty: the button opens nothing' } }] }],
    },
    image: {
      ...base,
      type: 'group',
      admin: { description: 'Pick an uploaded photo or paste a photo address (from /wp/… or the media library). Logos drawn in the page are not edited here.' },
      fields: [
        { name: 'media', label: 'Upload (optional)', type: 'upload', relationTo: 'media' },
        { type: 'row', fields: [{ name: 'src', label: 'Photo URL', type: 'text' }, { name: 'alt', label: 'Alt text', type: 'text' }] },
      ],
    },
    iconList: {
      ...base,
      type: 'group',
      fields: [{ name: 'items', label: 'Lines', type: 'array', fields: [{ name: 'html', label: 'Line', type: 'text' }] }],
    },
    counter: {
      ...base,
      type: 'group',
      fields: [
        { type: 'row', fields: COUNTER_KEYS.slice(0, 4).map((k) => ({ name: k, type: 'text' as const })) },
        { type: 'row', fields: COUNTER_KEYS.slice(4).map((k) => ({ name: k, type: 'text' as const })) },
      ],
    },
    iconBox: {
      ...base,
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea', admin: { description: HTML_NOTE } },
      ],
    },
    accordion: {
      ...base,
      type: 'group',
      label: 'Questions',
      admin: { description: 'The FAQ search data for Google is rewritten from these questions on Publish.' },
      fields: [
        {
          name: 'items',
          label: 'Questions',
          type: 'array',
          fields: [
            { name: 'question', type: 'text' },
            { name: 'answer', type: 'textarea', admin: { description: HTML_NOTE, rows: 5 } },
            { name: 'open', type: 'checkbox', label: 'Open when the page loads' },
            // Elementor's ids of the question: kept, so the page's styles and script still apply
            { name: 'item', type: 'text', admin: { hidden: true } },
            { name: 'container', type: 'text', admin: { hidden: true } },
            { name: 'widget', type: 'text', admin: { hidden: true } },
          ],
        },
      ],
    },
  };
  return (
    kinds[f.kind] ?? {
      ...base,
      type: 'json',
      admin: { description: `${f.kind}: edited as data. Change only the texts; keep every key.` },
    }
  );
}

export const layoutSectionTabs = (layout: (typeof LAYOUTS)[number]): Field => ({
  type: 'tabs',
  tabs: sectionsOf(layout).map((s) => ({
    name: s.name,
    label: label(s.name),
    fields: s.fields.map((f) => widgetField(f, `${layout}_${s.name}`)),
  })),
});

export const cityContentField: Field = {
  name: 'content',
  type: 'group',
  label: false,
  fields: LAYOUTS.map(
    (layout): Field => ({
      name: layoutKey(layout),
      label: LAYOUT_LABEL[layout] ?? layout,
      type: 'group',
      admin: { condition: (data) => data?.layout === layout },
      fields: [layoutSectionTabs(layout)],
    }),
  ),
};
