// Uploaded photos for the CMS. Stored locally in cms/media/ in dev, or on Vercel Blob / S3 when configured.
import type { CollectionConfig } from 'payload';
import { roleOf, superOnly } from '../access/roles';

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Photo', plural: 'Photos' },
  admin: {
    group: 'Photos',
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
    description: 'Upload photos here or from a page. Write in “alt” what the photo shows.',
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
