import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildConfig } from 'payload';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant';
import { s3Storage } from '@payloadcms/storage-s3';

import { Users } from './cms/collections/Users.js';
import { Sites } from './cms/collections/Sites.js';
import { Media } from './cms/collections/Media.js';
import { Posts } from './cms/collections/Posts.js';
import { Leads } from './cms/collections/Leads.js';
import { Events } from './cms/collections/Events.js';
import { Projects } from './cms/collections/Projects.js';
import { Cities } from './cms/collections/Cities.js';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Uploads go to the existing imkat-media S3 bucket once AWS keys are added in Vercel.
const s3Ready = Boolean(process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY);

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' | IMKAT CMS' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Posts, Events, Projects, Cities, Leads, Media, Sites, Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  db: mongooseAdapter({ url: process.env.MONGODB_URI || '' }),
  typescript: { autoGenerate: false },
  graphQL: { disable: true },
  plugins: [
    multiTenantPlugin({
      tenantsSlug: 'sites',
      collections: {
        posts: {},
        events: {},
        projects: {},
        cities: {},
        leads: {},
      },
      // admins see and edit every office's content
      userHasAccessToAllTenants: (user) => Boolean(user && user.role === 'admin'),
      i18n: { translations: { en: { 'nav-tenantSelector-label': 'Office' } } },
    }),
    ...(s3Ready
      ? [
          s3Storage({
            collections: { media: { prefix: 'cms' } },
            bucket: process.env.S3_BUCKET,
            config: {
              region: process.env.S3_REGION || 'us-east-1',
              credentials: {
                accessKeyId: process.env.S3_ACCESS_KEY_ID,
                secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
              },
            },
          }),
        ]
      : []),
  ],
});
