import type { CollectionConfig } from 'payload';
import { isAdmin, ROLES } from '../access/roles';

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email', group: 'Settings', defaultColumns: ['email', 'name', 'role'] },
  auth: true,
  access: {
    // the first user (created on the first visit to /admin) is made an admin by the hook below
    create: ({ req }) => !req.user || isAdmin({ req } as never),
    read: ({ req }) => (isAdmin({ req } as never) ? true : { id: { equals: req.user?.id } }),
    update: ({ req }) => (isAdmin({ req } as never) ? true : { id: { equals: req.user?.id } }),
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req });
          if (totalDocs === 0) data.role = 'admin';
        }
        return data;
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', admin: { description: 'Shown in the git history of each change you publish' } },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'author',
      options: ROLES,
      access: { update: ({ req }) => (req.user as { role?: string } | null)?.role === 'admin' },
    },
  ],
};
