import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildConfig, type Plugin } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { s3Storage } from '@payloadcms/storage-s3';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import sharp from 'sharp';
import { Users } from './collections/Users';
import { CityPages } from './collections/CityPages';
import { Media } from './collections/Media';
import { Posts } from './collections/Posts';
import { Projects } from './collections/Projects';
import { Events } from './collections/Events';
import { Models } from './collections/Models';
import { SeoPages } from './collections/SeoPages';
import { SiteSettings } from './globals/SiteSettings';
import { CityLayouts } from './globals/CityLayouts';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const localDb = /@(localhost|127\.0\.0\.1|\[::1\])[:/]|\/\/(localhost|127\.0\.0\.1|\[::1\])[:/]/.test(process.env.DATABASE_URL || '');

const plugins: Plugin[] = [];
if (process.env.BLOB_READ_WRITE_TOKEN) {
  plugins.push(
    vercelBlobStorage({
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  );
} else if (process.env.S3_BUCKET) {
  plugins.push(
    s3Storage({
      collections: { media: true },
      bucket: process.env.S3_BUCKET,
      config: {
        region: process.env.S3_REGION || 'us-west-2',
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
        ...(process.env.S3_ENDPOINT ? { endpoint: process.env.S3_ENDPOINT } : {}),
      },
    }),
  );
}

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' | IMKAT CMS' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [CityPages, SeoPages, Projects, Events, Models, Posts, Media, Users],
  globals: [SiteSettings, CityLayouts],
  plugins,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // development changes the tables of a database on this computer by itself; any other database only through
    // migrations (docs/cms.md), also when a script such as import:all runs against it from here
    push: process.env.NODE_ENV !== 'production' && localDb,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  // a page file is kept whole (the `source` field); widget texts are long HTML
  defaultMaxTextLength: 2_000_000,
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  telemetry: false,
});
