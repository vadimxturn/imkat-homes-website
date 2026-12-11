export const Users = {
  slug: 'users',
  admin: { useAsTitle: 'email', group: 'Settings' },
  auth: true,
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      options: [
        { label: 'Admin (all offices)', value: 'admin' },
        { label: 'Editor (assigned offices only)', value: 'editor' },
      ],
      access: { update: ({ req }) => req.user?.role === 'admin' },
    },
  ],
};
