import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { getPayload } from 'payload';
import config from '@payload-config';
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical';

// One-time import of the WordPress blog into the CMS. Admins only (uses the /admin login cookie).
// POST /cms-import/?site=main&offset=0&limit=15  -> creates posts that don't exist yet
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
  const { user } = await payload.auth({ headers: req.headers });
  if (!user || user.role !== 'admin') return Response.json({ error: 'Log in to /admin as an admin first' }, { status: 401 });

  const url = new URL(req.url);
  const site = url.searchParams.get('site') || 'main';
  const offset = Number(url.searchParams.get('offset') || 0);
  const limit = Number(url.searchParams.get('limit') || 15);
  if (!SITES[site]) return Response.json({ error: 'unknown site' }, { status: 400 });

  const all = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'cms', `import-${site}.json`), 'utf8'));
  const tenant = await siteId(payload, site);
  const editorConfig = await editorConfigFactory.default({ config: payload.config });
  const toLexical = (html) => convertHTMLToLexical({ editorConfig, html, JSDOM });

  const created = [], skipped = [], failed = [];
  for (const d of all.slice(offset, offset + limit)) {
    const exists = await payload.find({
      collection: 'posts',
      where: { and: [{ tenant: { equals: tenant } }, { slug: { equals: d.slug } }] },
      limit: 1, depth: 0, draft: true,
    });
    if (exists.docs.length) { skipped.push(d.slug); continue; }
    try {
      const sections = d.sections.map((s) => ({
        title: s.title || ' ',
        content: s.content.map((b) =>
          b.blockType === 'text' ? { blockType: 'text', body: toLexical(b.html) }
          : b.blockType === 'image' ? { blockType: 'image', url: b.url, alt: b.alt }
          : { blockType: 'html', html: b.html }
        ),
      }));
      await payload.create({
        collection: 'posts',
        draft: false,
        data: {
          tenant,
          _status: 'published',
          title: d.title,
          slug: d.slug,
          publishedAt: d.publishedAt,
          category: d.category,
          featuredImage: d.featuredImage,
          sections,
          seo: d.seo,
          wpPath: d.wpPath,
        },
      });
      created.push(d.slug);
    } catch (e) {
      failed.push({ slug: d.slug, error: String(e?.message || e).slice(0, 300) });
    }
  }
  return Response.json({ site, total: all.length, offset, next: offset + limit < all.length ? offset + limit : null, created, skipped, failed });
}
