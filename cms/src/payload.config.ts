import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildConfig, type Plugin } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { resendAdapter } from '@payloadcms/email-resend';
import { s3Storage } from '@payloadcms/storage-s3';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import sharp from 'sharp';
import { Users } from './collections/Users';
import { CityPages } from './collections/CityPages';
import { ClientCityPages } from './collections/ClientCityPages';
import { Media } from './collections/Media';
import { Posts } from './collections/Posts';
import { Projects } from './collections/Projects';
import { Events } from './collections/Events';
import { SeoPages } from './collections/SeoPages';
import { Franchises } from './collections/Franchises';
import { FranchisePages } from './collections/FranchisePages';
import { SitePages } from './collections/SitePages';
import { FaqSets, GoogleReviews, LandingPages, ModelPages, PackagePages } from './collections/ValuePages';
import { SiteSettings } from './globals/SiteSettings';
import { CityLayouts } from './globals/CityLayouts';
import { noUnpublish } from './admin/noUnpublish';
import { isLocalDb } from './localDb';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const parseFrom = (raw: string) => {
  const m = raw.trim().match(/^(.+?)\s*<([^>]+)>$/);
  return m
    ? { name: m[1].replace(/^["']|["']$/g, '').trim() || 'IMKAT CMS', address: m[2].trim() }
    : { name: 'IMKAT CMS', address: raw.trim() };
};

// Password reset emails need BOTH RESEND_API_KEY and EMAIL_FROM; without them, Payload logs that no email adapter is set.
const email =
  process.env.RESEND_API_KEY && process.env.EMAIL_FROM
    ? (() => {
        const from = parseFrom(process.env.EMAIL_FROM);
        return resendAdapter({
          apiKey: process.env.RESEND_API_KEY,
          defaultFromAddress: from.address,
          defaultFromName: from.name,
        });
      })()
    : undefined;

// Password reset links read config.serverURL (falling back to empty string otherwise). Use Vercel's domain vars online so links never point to localhost.
const serverURL =
  process.env.CMS_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : undefined);

// Uploaded photos: Vercel Blob (BLOB_READ_WRITE_TOKEN), or S3 (S3_BUCKET), or cms/media/ on this computer.
//   disablePayloadAccessControl: a photo's address is its public one, which the website can show; otherwise it would be
//     /api/media/..., an address only the CMS has
//   alwaysInsertFields: the same database columns with and without a storage, so the migrations fit both
const media = { media: { disablePayloadAccessControl: true as const } };
const useS3 = !process.env.BLOB_READ_WRITE_TOKEN && Boolean(process.env.S3_BUCKET);
const plugins: Plugin[] = [
  useS3
    ? s3Storage({
        collections: media,
        alwaysInsertFields: true,
        bucket: process.env.S3_BUCKET!,
        config: {
          region: process.env.S3_REGION || 'us-west-2',
          credentials: {
            accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
            secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
          },
          ...(process.env.S3_ENDPOINT ? { endpoint: process.env.S3_ENDPOINT } : {}),
        },
      })
    : vercelBlobStorage({
        collections: media,
        alwaysInsertFields: true,
        enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
        token: process.env.BLOB_READ_WRITE_TOKEN || '',
      }),
];

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' | IMKAT CMS' },
    // one look for everyone, in the website's colours (custom.css)
    theme: 'light',
    dateFormat: 'MMM d, yyyy, h:mm a',
    importMap: { baseDir: path.resolve(dirname) },
    // the simpler screens (CMS7): the site picker at the top, a home screen with big buttons
    components: {
      graphics: { Logo: '/components/Brand#Logo', Icon: '/components/Brand#Icon' },
      beforeLogin: ['/components/Brand#LoginHelp'],
      actions: ['/components/SitePicker#SitePicker'],
      views: { dashboard: { Component: '/components/Home#Home' } },
    },
  },
  // the button that opens an entry's page (admin.preview of each collection)
  i18n: { translations: { en: { version: { preview: 'View on website' } } } },
  // in menu order: Pages, Projects and events, Blog, SEO, Photos, Settings
  // no "API" tab on the edit screens: it shows raw data editors do not need
  collections: [SitePages, ClientCityPages, LandingPages, ModelPages, PackagePages, FaqSets, GoogleReviews, FranchisePages, CityPages, Projects, Events, Posts, SeoPages, Media, Franchises, Users].map((c) => ({ ...c, admin: { ...c.admin, hideAPIURL: true } })),
  globals: [SiteSettings, CityLayouts],
  plugins: [...plugins, noUnpublish],
  ...(email ? { email } : {}),
  ...(serverURL ? { serverURL } : {}),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // development changes the tables of a database on this computer by itself; any other database only through
    // migrations (docs/cms.md), also when a script such as import:all runs against it from here
    push: process.env.NODE_ENV !== 'production' && isLocalDb(),
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  // a page file is kept whole (the `source` field); widget texts are long HTML
  defaultMaxTextLength: 2_000_000,
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  telemetry: false,
});
