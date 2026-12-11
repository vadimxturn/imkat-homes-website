export const Media = {
  slug: 'media',
  admin: { group: 'Content' },
  access: { read: () => true },
  upload: { mimeTypes: ['image/*'] },
  fields: [{ name: 'alt', type: 'text' }],
};
