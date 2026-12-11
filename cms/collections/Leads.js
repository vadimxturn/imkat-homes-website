// Every form submission from the site, stored per office and forwarded to that office's webhook.
export const Leads = {
  slug: 'leads',
  labels: { singular: 'Form submission', plural: 'Form submissions' },
  admin: { useAsTitle: 'name', group: 'Leads', defaultColumns: ['name', 'email', 'phone', 'formName', 'page', 'createdAt'] },
  access: {
    create: () => false, // only the site's /api/lead route writes these (Local API)
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => req.user?.role === 'admin',
  },
  fields: [
    { name: 'name', type: 'text' },
    { name: 'email', type: 'text' },
    { name: 'phone', type: 'text' },
    { name: 'formName', type: 'text' },
    { name: 'page', type: 'text' },
    { name: 'forwarded', type: 'checkbox', defaultValue: false, admin: { description: 'Sent to the office webhook' } },
    { name: 'data', type: 'json', admin: { description: 'Every field that was submitted' } },
  ],
};
