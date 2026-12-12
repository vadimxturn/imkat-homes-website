import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { cache } from 'react';

// Content that lives in Payload (MongoDB). Everything here is optional: without a database the
// site keeps serving the captured WordPress pages.
export const cmsEnabled = Boolean(process.env.MONGODB_URI && process.env.PAYLOAD_SECRET);

export const SITE_PREFIX = { main: '', reno: '/reno' };

export function siteOf(p) {
  return p === '/reno/' || p.startsWith('/reno/') ? 'reno' : 'main';
}

export const getPayloadClient = cache(async () => {
  if (!cmsEnabled) return null;
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
    return await getPayload({ config });
  } catch (e) {
    console.error('CMS unavailable', e?.message);
    return null;
  }
});

export const getSiteId = cache(async (site) => {
  const payload = await getPayloadClient();
  if (!payload) return null;
  const r = await payload.find({ collection: 'sites', where: { slug: { equals: site } }, limit: 1, depth: 0 });
  return r.docs[0]?.id || null;
});

// "/slug/" or "/reno/slug/" -> published post for that office, if the CMS has one
export const getPostByPath = cache(async (p) => {
  const site = siteOf(p);
  const rest = p.slice(SITE_PREFIX[site].length).replace(/^\/|\/$/g, '');
  if (!rest || rest.includes('/')) return null;
  const payload = await getPayloadClient();
  const siteId = payload && (await getSiteId(site));
  if (!siteId) return null;
  const r = await payload.find({
    collection: 'posts',
    where: { and: [{ tenant: { equals: siteId } }, { slug: { equals: rest } }, { _status: { equals: 'published' } }] },
    limit: 1,
    depth: 1,
  });
  return r.docs[0] ? { ...r.docs[0], site } : null;
});

export const getLatestPosts = cache(async (site, limit = 200) => {
  const payload = await getPayloadClient();
  const siteId = payload && (await getSiteId(site));
  if (!siteId) return [];
  const r = await payload.find({
    collection: 'posts',
    where: { and: [{ tenant: { equals: siteId } }, { _status: { equals: 'published' } }] },
    sort: '-publishedAt',
    limit,
    depth: 1,
    select: { title: true, slug: true, category: true, publishedAt: true, featuredImage: true },
  });
  return r.docs;
});

// URL folder of each collection inside an office site
export const ROUTE = { events: '/events', projects: '/project', cities: '/cities' };

// "/events/slug/", "/reno/project/slug/" -> { collection, doc }
export const getEntryByPath = cache(async (p) => {
  const site = siteOf(p);
  const rest = p.slice(SITE_PREFIX[site].length);
  for (const [collection, base] of Object.entries(ROUTE)) {
    const m = rest.match(new RegExp(`^${base}/([^/]+)/$`));
    if (!m) continue;
    const payload = await getPayloadClient();
    const siteId = payload && (await getSiteId(site));
    if (!siteId) return null;
    const r = await payload.find({
      collection,
      where: { and: [{ tenant: { equals: siteId } }, { slug: { equals: m[1] } }, { _status: { equals: 'published' } }] },
      limit: 1,
      depth: 1,
    });
    return r.docs[0] ? { collection, doc: { ...r.docs[0], site } } : null;
  }
  return null;
});

export const listEntries = cache(async (collection, site, { sort, where = [], limit = 500 } = {}) => {
  const payload = await getPayloadClient();
  const siteId = payload && (await getSiteId(site));
  if (!siteId) return [];
  const r = await payload.find({
    collection,
    where: { and: [{ tenant: { equals: siteId } }, { _status: { equals: 'published' } }, ...where] },
    sort,
    limit,
    depth: 1,
  });
  return r.docs.map((d) => ({ ...d, site }));
});

export const getAllPostPaths = cache(async () => {
  const out = [];
  for (const site of Object.keys(SITE_PREFIX)) {
    for (const d of await getLatestPosts(site, 1000)) out.push(`${SITE_PREFIX[site]}/${d.slug}/`);
    for (const [collection, base] of Object.entries(ROUTE)) {
      for (const d of await listEntries(collection, site, { limit: 1000 })) out.push(`${SITE_PREFIX[site]}${base}/${d.slug}/`);
    }
  }
  return out;
});

const tplCache = {};
export function cmsTemplate(name) {
  if (!tplCache[name]) tplCache[name] = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'cms', `${name}.json`), 'utf8'));
  return tplCache[name];
}

export function postTemplate(site) {
  return cmsTemplate(`post-template-${site}`);
}
