import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { getPayload } from 'payload';
import config from '@payload-config';
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical';

// One-time import of the WordPress blog into the CMS. Admins only (uses the /admin login cookie).
// POST /cms-import/?kind=posts|events|projects&site=main&offset=0&limit=15  -> creates entries that don't exist yet
export const maxDuration = 60;
export const dynamic = 'force-dynamic';

const SITES = {
  main: { name: 'Sacramento & Bay Area', pathPrefix: '' },
  reno: { name: 'Reno', pathPrefix: '/reno' },
};

async function siteId(payload, slug) {
  const r = await payload.find({ collection: 'sites', where: { slug: { equals: slug } }, limit: 1, depth: 0 });
  if (r.docs[0]) return r.docs[0].id;
  const doc = await payload.create({ collection: 'sites', data: { slug, ...SITES[slug] } });
  return doc.id;
}

export async function POST(req) {
  const payload = await getPayload({ config });
  // allowed for a logged-in admin, or with the server's own secret (one-time setup before any login exists)
  const keyOk = Boolean(process.env.PAYLOAD_SECRET) && req.headers.get('x-import-key') === process.env.PAYLOAD_SECRET;
  const { user } = keyOk ? { user: null } : await payload.auth({ headers: req.headers });
  if (!keyOk && (!user || user.role !== 'admin')) return Response.json({ error: 'Log in to /admin as an admin first' }, { status: 401 });

  const url = new URL(req.url);
  const site = url.searchParams.get('site') || 'main';
  const kind = url.searchParams.get('kind') || 'posts';
  if (!['posts', 'events', 'projects', 'cities'].includes(kind)) return Response.json({ error: 'unknown kind' }, { status: 400 });
  const offset = Number(url.searchParams.get('offset') || 0);
  const limit = Number(url.searchParams.get('limit') || 15);
  if (!SITES[site]) return Response.json({ error: 'unknown site' }, { status: 400 });

  const all = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'cms', kind === 'posts' ? `import-${site}.json` : `import-${kind}-${site}.json`), 'utf8'));
  const tenant = await siteId(payload, site);
  const editorConfig = await editorConfigFactory.default({ config: payload.config });
  const toLexical = (html) => convertHTMLToLexical({ editorConfig, html, JSDOM });
  // cities: nearby links point at other city entries (run the import a second time with update=1 to fill them all)
  if (kind === 'cities') {
    const r = await payload.find({ collection: 'cities', where: { tenant: { equals: tenant } }, limit: 1000, depth: 0, draft: true, select: { slug: true } });
    const ids = Object.fromEntries(r.docs.map((x) => [x.slug, x.id]));
    for (const d of all) d.nearbyIds = (d.nearby || []).map((s) => ids[s]).filter(Boolean);
  }

  const created = [], skipped = [], failed = [];
  for (const d of all.slice(offset, offset + limit)) {
    const exists = await payload.find({
      collection: kind,
      where: { and: [{ tenant: { equals: tenant } }, { slug: { equals: d.slug } }] },
      limit: 1, depth: 0, draft: true,
    });
    if (exists.docs.length) {
      if (url.searchParams.get('update') === '1') {
        try {
          await payload.update({ collection: kind, id: exists.docs[0].id, draft: false, data: { _status: 'published', ...toData(kind, d, toLexical) } });
          created.push(d.slug + ' (updated)');
        } catch (e) { failed.push({ slug: d.slug, error: String(e?.message || e).slice(0, 300) }); }
      } else skipped.push(d.slug);
      continue;
    }
    try {
      await payload.create({ collection: kind, draft: false, data: { tenant, _status: 'published', ...toData(kind, d, toLexical) } });
      created.push(d.slug);
    } catch (e) {
      failed.push({ slug: d.slug, error: String(e?.message || e).slice(0, 300) });
    }
  }
  return Response.json({ site, total: all.length, offset, next: offset + limit < all.length ? offset + limit : null, created, skipped, failed });
}

const parseDay = (s) => {
  const t = Date.parse(`${s} 12:00 UTC`);
  return Number.isNaN(t) ? new Date().toISOString() : new Date(t).toISOString();
};
const lex = (toLexical, html) => (html && html.trim() ? toLexical(html.trim().startsWith('<') ? html : `<p>${html}</p>`) : undefined);

function toData(kind, d, toLexical) {
  if (kind === 'posts') {
    return {
      title: d.title, slug: d.slug, publishedAt: d.publishedAt, category: d.category, featuredImage: d.featuredImage,
      sections: d.sections.map((s) => ({
        title: s.title || ' ',
        content: s.content.map((b) =>
          b.blockType === 'text' ? { blockType: 'text', body: toLexical(b.html) }
          : b.blockType === 'image' ? { blockType: 'image', url: b.url, alt: b.alt }
          : { blockType: 'html', html: b.html }),
      })),
      seo: d.seo, wpPath: d.wpPath,
    };
  }
  if (kind === 'cities') {
    const keys = ['name', 'slug', 'county', 'region', 'order', 'heroImage', 'intro', 'trusted', 'regulations', 'estimate', 'process', 'reasons', 'cta',
      'options', 'options_lead', 'stats', 'lat', 'lng', 'h_hero', 'projects_text', 'h_trusted', 'h_options', 'h_estimate', 'h_rules', 'h_process',
      'h_reasons', 'h_cta', 'seo', 'wpPath'];
    const out = Object.fromEntries(keys.filter((k) => d[k] != null).map((k) => [k, d[k]]));
    out.hero_checks = (d.hero_checks || []).map((text) => ({ text }));
    if (d.nearbyIds && d.nearbyIds.length) out.nearby = d.nearbyIds;
    return out;
  }
  if (kind === 'events') {
    return {
      title: d.title, headline: d.headline, slug: d.slug, eventDate: parseDay(d.date), startTime: d.startTime, endTime: d.endTime,
      locationName: d.locationName, address: d.address, heroImage: d.heroImage, intro: lex(toLexical, d.introHtml),
      seo: d.seo, wpPath: d.wpPath,
    };
  }
  return {
    title: d.title, slug: d.slug, order: d.order, location: d.location, area: d.area, yearBuilt: d.yearBuilt, style: d.style,
    bedrooms: d.bedrooms != null && d.bedrooms !== '' ? Number(d.bedrooms) : undefined,
    bathrooms: d.bathrooms != null && d.bathrooms !== '' ? Number(d.bathrooms) : undefined,
    description: lex(toLexical, d.descriptionHtml), highlights: lex(toLexical, d.highlightsHtml),
    featuredPhotos: d.featuredPhotos, gallery: d.gallery, videoUrl: d.videoUrl, videoCover: d.videoCover, tour3dUrl: d.tour3dUrl,
    seo: d.seo, wpPath: d.wpPath,
  };
}
