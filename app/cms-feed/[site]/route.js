import fs from 'node:fs';
import path from 'node:path';
import { getLatestPosts, SITE_PREFIX } from '@/cms/lib/cms';
import { cardHtml } from '@/cms/lib/renderPost';

// Blog page filter data ({ all: html, cost: html, ... }) built from the CMS.
// Falls back to the captured WordPress list until posts are in the CMS.
export const revalidate = 300;

const TERMS = ['cost', 'design', 'featured', 'guide', 'uncategorized'];

export function generateStaticParams() {
  return Object.keys(SITE_PREFIX).map((site) => ({ site }));
}

export async function GET(_req, { params }) {
  const { site } = await params;
  if (!(site in SITE_PREFIX)) return Response.json({}, { status: 404 });
  const posts = await getLatestPosts(site, 500);
  if (!posts.length) {
    const file = path.join(process.cwd(), 'public', 'wp', site === 'main' ? '' : site, 'blog.json');
    return new Response(fs.readFileSync(file, 'utf8'), { headers: { 'content-type': 'application/json' } });
  }
  const out = { all: posts.map((p) => cardHtml(p, site)).join('') };
  for (const t of TERMS) out[t] = posts.filter((p) => p.category === t).map((p) => cardHtml(p, site)).join('');
  return Response.json(out);
}
