import fs from 'node:fs';
import path from 'node:path';
import { responsiveData } from '@/lib/images';
import { withNewProjects } from '@/lib/data/projectCards';
import { withProjectCards } from '@/lib/data/projectEdits';
import { withModelCards } from '@/lib/data/modelEdits';
import { withBlogPosts } from '@/lib/data/postEdits';

// Serves the generated card data in public/wp/ with phone-size photos added.
// next.config.mjs points /wp/cards.json and the others here.
export const dynamic = 'force-static';
export const dynamicParams = false;

const FILES = Object.fromEntries(
  ['cards', 'ajax', 'blog'].flatMap((n) => [[`${n}.json`, [`${n}.json`]], [`reno-${n}.json`, ['reno', `${n}.json`]]]),
);

export function generateStaticParams() {
  return Object.keys(FILES).map((file) => ({ file }));
}

export async function GET(_req, { params }) {
  const { file } = await params;
  const raw = fs.readFileSync(path.join(process.cwd(), 'public', 'wp', ...FILES[file]), 'utf8');
  // project and plan cards with the values edited in the CMS
  const data = JSON.parse(raw, (_key, value) => (typeof value === 'string' ? withModelCards(withProjectCards(value)) : value));
  const site = file.startsWith('reno-') ? 'reno' : 'main';
  // the bedroom tabs of the plan list go by the number of bedrooms on the card
  if (file.endsWith('cards.json')) data.models = data.models.map((m) => ({ ...m, beds: [m.html.match(/(\d+) Bedroom/)?.[1] ?? m.beds[0]] }));
  // and the projects made in the CMS
  if (file.endsWith('cards.json')) data.projects = withNewProjects(data.projects, site);
  // the blog lists with the posts edited and made in the CMS
  return Response.json(responsiveData(file.endsWith('blog.json') ? withBlogPosts(data, site) : data));
}
