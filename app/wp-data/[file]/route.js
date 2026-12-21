import fs from 'node:fs';
import path from 'node:path';
import { responsiveData } from '@/lib/images';
import { withProjectCards } from '@/lib/data/projectEdits';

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
  // project cards with the values edited in the CMS
  const data = JSON.parse(raw, (_key, value) => (typeof value === 'string' ? withProjectCards(value) : value));
  return Response.json(responsiveData(data));
}
