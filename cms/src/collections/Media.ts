// Uploaded photos for the CMS. Stored locally in cms/media/ in dev, or on Vercel Blob / S3 when configured.
import type { CollectionConfig } from 'payload';
import { roleOf, superOnly } from '../access/roles';

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Assets',
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'mimeType', 'updatedAt'],
  },
  access: {
    read: () => true,
    // photos are shared by all sites: super and franchise admins upload; only a super admin deletes
    create: ({ req }) => ['super_admin', 'franchise_admin'].includes(roleOf(req) ?? ''),
    update: ({ req }) => ['super_admin', 'franchise_admin'].includes(roleOf(req) ?? ''),
    delete: superOnly,
  },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*'],
  },
  fields: [{ name: 'alt', type: 'text' }],
};
