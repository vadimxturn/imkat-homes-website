// One entry per office website: Sacramento/Bay Area ("main", served at /) and Reno (/reno/).
export const Sites = {
  slug: 'sites',
  labels: { singular: 'Office site', plural: 'Office sites' },
  admin: { useAsTitle: 'name', group: 'Settings', defaultColumns: ['name', 'slug', 'pathPrefix'] },
  access: {
    read: () => true,
    create: ({ req }) => req.user?.role === 'admin',
    update: ({ req }) => req.user?.role === 'admin',
    delete: () => false,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, admin: { description: 'main or reno' } },
    { name: 'pathPrefix', type: 'text', defaultValue: '', admin: { description: 'URL folder for this office: empty for the main site, /reno for Reno' } },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'address', type: 'textarea' },
    {
      name: 'leadWebhookUrl',
      type: 'text',
      admin: { description: 'GoHighLevel (or other) webhook that receives this office’s form submissions' },
      access: { read: ({ req }) => Boolean(req.user) },
    },
  ],
};
