import { revalidatePost } from '../lib/revalidate.js';

const CATEGORIES = [
  { label: 'Cost', value: 'cost' },
  { label: 'Design', value: 'design' },
  { label: 'Featured', value: 'featured' },
  { label: 'Guide', value: 'guide' },
  { label: 'Uncategorized', value: 'uncategorized' },
];

// Blog post, rendered inside the site's existing blog template (title, date, badge,
// featured image, table of contents built from the section titles, related posts).
export const Posts = {
  slug: 'posts',
  labels: { singular: 'Blog post', plural: 'Blog posts' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'slug', 'category', 'publishedAt', '_status'],
    listSearchableFields: ['title', 'slug'],
  },
  versions: { drafts: true, maxPerDoc: 25 },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  hooks: { afterChange: [revalidatePost], afterDelete: [revalidatePost] },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'slug',
          type: 'text',
          required: true,
          index: true,
          admin: { description: 'URL: /slug/ on the main site, /reno/slug/ on Reno' },
          hooks: {
            beforeValidate: [({ value, data }) => String(value || data?.title || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')],
          },
        },
        { name: 'publishedAt', type: 'date', required: true, defaultValue: () => new Date().toISOString(), admin: { date: { pickerAppearance: 'dayOnly' } } },
      ],
    },
    { name: 'category', type: 'select', required: true, defaultValue: 'uncategorized', options: CATEGORIES },
    {
      name: 'featuredImage',
      type: 'group',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Upload an image, or paste an image URL below' } },
        { name: 'url', type: 'text', label: 'Image URL' },
        { name: 'alt', type: 'text' },
      ],
    },
    {
      name: 'sections',
      type: 'array',
      labels: { singular: 'Section', plural: 'Sections' },
      admin: { description: 'Each section gets an H2 and an entry in the table of contents', initCollapsed: true },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'content',
          type: 'blocks',
          blocks: [
            { slug: 'text', labels: { singular: 'Text', plural: 'Text' }, fields: [{ name: 'body', type: 'richText' }] },
            {
              slug: 'image',
              labels: { singular: 'Image', plural: 'Images' },
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media' },
                { name: 'url', type: 'text', label: 'Image URL' },
                { name: 'alt', type: 'text' },
              ],
            },
            {
              slug: 'html',
              labels: { singular: 'Custom HTML (tables, calculators)', plural: 'Custom HTML' },
              fields: [{ name: 'html', type: 'code', admin: { language: 'html' } }],
            },
          ],
        },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        { name: 'metaTitle', type: 'text', admin: { description: 'Defaults to the post title' } },
        { name: 'metaDescription', type: 'textarea' },
        { name: 'ogImage', type: 'text', label: 'Social share image URL', admin: { description: 'Defaults to the featured image' } },
        { name: 'noindex', type: 'checkbox', label: 'Hide from Google (noindex)' },
        { name: 'schema', type: 'json', label: 'Structured data (JSON-LD)', admin: { description: 'Imported from WordPress. Leave empty on new posts: BlogPosting schema is generated automatically.' } },
      ],
    },
    { name: 'wpPath', type: 'text', admin: { readOnly: true, position: 'sidebar', description: 'Original WordPress URL' } },
  ],
};
