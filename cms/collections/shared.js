// Fields shared by the CMS collections
export const slugField = (description) => ({
  name: 'slug',
  type: 'text',
  required: true,
  index: true,
  admin: { description },
  hooks: {
    beforeValidate: [({ value, data }) => String(value || data?.title || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')],
  },
});

export const imageGroup = (name, label) => ({
  name,
  label,
  type: 'group',
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Upload an image, or paste an image URL below' } },
    { name: 'url', type: 'text', label: 'Image URL' },
    { name: 'alt', type: 'text' },
  ],
});

export const photoList = (name, label, description) => ({
  name,
  label,
  type: 'array',
  admin: { description, initCollapsed: true },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'url', type: 'text', label: 'Image URL' },
    { name: 'alt', type: 'text' },
  ],
});

export const seoGroup = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  fields: [
    { name: 'metaTitle', type: 'text', admin: { description: 'Defaults to the title' } },
    { name: 'metaDescription', type: 'textarea' },
    { name: 'ogImage', type: 'text', label: 'Social share image URL', admin: { description: 'Defaults to the main photo' } },
    { name: 'noindex', type: 'checkbox', label: 'Hide from Google (noindex)' },
    { name: 'schema', type: 'json', label: 'Structured data (JSON-LD)', admin: { description: 'Imported from WordPress. Leave empty on new entries.' } },
  ],
};

export const wpPathField = { name: 'wpPath', type: 'text', admin: { readOnly: true, position: 'sidebar', description: 'Original WordPress URL' } };
