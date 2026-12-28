import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APIError, buildConfig, type Plugin } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { resendAdapter } from '@payloadcms/email-resend';
import { s3Storage } from '@payloadcms/storage-s3';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import sharp from 'sharp';
import { Users } from './collections/Users';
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
import { BlogCategories } from './globals/BlogCategories';
import { MenuMain, MenuReno } from './globals/Menus';
import { Redirects } from './globals/Redirects';
import { SiteSettings } from './globals/SiteSettings';
import { noUnpublish } from './admin/noUnpublish';
import { alertOnError } from './alerts';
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
        addRandomSuffix: true,
        clientUploads: true,
        enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
        token: process.env.BLOB_READ_WRITE_TOKEN || '',
      }),
];

// Photos go from the browser straight to Vercel Blob; this address of the CMS first gives each one its place there.
//   A random part in the name: for a name that is already in Photos the plugin (3.97.0) otherwise saves an address without
//     a file, and a third photo with that name replaces the second. addRandomSuffix is only for files sent through the CMS.
//   Only images: the CMS checks the file after the upload, when a refused one is already public in the store.
const directUploads: Plugin = (config) => ({
  ...config,
  endpoints: config.endpoints?.map((endpoint) =>
    endpoint.path !== '/vercel-blob-client-upload-route'
      ? endpoint
      : {
          ...endpoint,
          handler: async (req) => {
            if (req.searchParams.get('issue-client-upload') === '1') {
              const file = await req.json?.();
              if (typeof file?.mimeType === 'string' && !file.mimeType.startsWith('image/')) throw new APIError('Only photos can be uploaded here.', 400, null, true);
              if (typeof file?.filename === 'string') {
                const { name, ext } = path.parse(file.filename);
                file.filename = `${name}-${randomBytes(6).toString('hex')}${ext}`;
              }
              req.json = async () => file;
            }
            return endpoint.handler(req);
          },
        },
  ),
});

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
  collections: [SitePages, ClientCityPages, LandingPages, ModelPages, PackagePages, FaqSets, GoogleReviews, FranchisePages, Projects, Events, Posts, SeoPages, Media, Franchises, Users].map((c) => ({ ...c, admin: { ...c.admin, hideAPIURL: true } })),
  globals: [BlogCategories, SiteSettings, MenuMain, MenuReno, Redirects],
  plugins: [...plugins, directUploads, noUnpublish],
  hooks: { afterError: [alertOnError] },
  ...(email ? { email } : {}),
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
