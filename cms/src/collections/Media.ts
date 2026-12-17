// Uploaded photos for the CMS. Stored locally in cms/media/ in dev, or on Vercel Blob / S3 when configured.
import type { CollectionConfig } from 'payload';
import { canPublish, loggedIn } from '../access/roles';

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Assets',
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'mimeType', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: loggedIn,
    update: loggedIn,
    delete: ({ req }) => canPublish(req),
  },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*'],
  },
  fields: [{ name: 'alt', type: 'text' }],
};
