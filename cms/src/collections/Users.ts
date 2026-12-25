import { APIError, type CollectionConfig } from 'payload';
import { isSuper, ROLES, superOnly } from '../access/roles';
import { notSuper } from '../admin/plain';

const onlySuper = ({ req }: { req: Parameters<typeof isSuper>[0] }) => isSuper(req);
const supers = async (req: Parameters<typeof isSuper>[0]) =>
  (await req.payload.count({ collection: 'users', where: { role: { equals: 'super_admin' } }, req, overrideAccess: true })).totalDocs;

const resetOrigin = (reqUrl?: string) => {
  if (process.env.CMS_URL) return process.env.CMS_URL.replace(/\/$/, '');
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  let port = '';
  try {
    if (reqUrl) port = new URL(reqUrl).port;
  } catch {}
  return `http://localhost:${port || process.env.PORT || 3100}`;
};

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email', group: 'Settings', defaultColumns: ['email', 'name', 'role', 'sites'], hidden: notSuper },
  auth: {
    forgotPassword: {
      generateEmailHTML: ({ req, token } = {}) => {
        const url = `${resetOrigin(req?.url)}/admin/reset/${token}`;
        return `${req!.t('authentication:youAreReceivingResetPassword' as never)}\n    <a href="${url}">${url}</a>\n    ${req!.t('authentication:youDidNotRequestPassword' as never)}`;
      },
    },
  },
  access: {
    // only a super admin adds users; the very first user (the first visit to /admin) is the one exception
    create: async ({ req }) => isSuper(req) || (!req.user && (await req.payload.count({ collection: 'users', req, overrideAccess: true })).totalDocs === 0),
    read: ({ req }) => (isSuper(req) ? true : { id: { equals: req.user?.id } }),
    update: ({ req }) => (isSuper(req) ? true : { id: { equals: req.user?.id } }),
    delete: superOnly,
  },
  hooks: {
    beforeOperation: [
      // also for the first user (a create) and the reset page; a save without a new password, and logging in, are not checked
      ({ args, operation }) => {
        if (operation !== 'create' && operation !== 'update' && operation !== 'resetPassword') return args;
        const password = (args as { data?: { password?: unknown } }).data?.password;
        if (operation === 'update' && (password === undefined || password === null || password === '')) return args;
        if (typeof password !== 'string' || password.length < 12) throw new APIError('The password must have at least 12 characters.', 400, null, true);
        return args;
      },
    ],
    beforeChange: [
      async ({ data, operation, originalDoc, req }) => {
        // the very first user (the first visit to /admin) is the super admin; scripts that add users set the role
        if (operation === 'create' && !req.user && (await req.payload.count({ collection: 'users', req, overrideAccess: true })).totalDocs === 0) {
          data.role = 'super_admin';
          data.sites = [];
        }
        // the CMS always keeps one super admin
        if (operation === 'update' && originalDoc?.role === 'super_admin' && data.role && data.role !== 'super_admin' && (await supers(req)) <= 1) {
          throw new APIError('This is the only super admin. Make another user super admin first.', 400, null, true);
        }
        return data;
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        const user = await req.payload.findByID({ collection: 'users', id, req, overrideAccess: true });
        if (user.role === 'super_admin' && (await supers(req)) <= 1) throw new APIError('This is the only super admin; it cannot be deleted.', 400, null, true);
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', admin: { description: 'Shown in the git history of each change you publish' } },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'franchise_admin',
      options: ROLES,
      access: { create: onlySuper, update: onlySuper },
    },
    {
      name: 'sites',
      label: 'Franchises',
      type: 'relationship',
      relationTo: 'franchises',
      hasMany: true,
      access: { create: onlySuper, update: onlySuper },
      admin: {
        description: 'The franchises this user works on. A super admin works on all of them and on the main site.',
        condition: (data) => data?.role !== 'super_admin',
      },
    },
  ],
};
