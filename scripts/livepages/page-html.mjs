// The HTML of the pages the live page components are made from (scripts/live-pages.py): what the site would draw from
// the stored copies. Prints { address: html } for every address given, or for all when none is; --list prints every address.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './site-imports.mjs';

const { allPaths, getPage, pageHtml } = await import(pathToFileURL(path.join(ROOT, 'lib', 'content.js')).href);
const wanted = process.argv.slice(2);
if (wanted[0] === '--list') {
  fs.writeFileSync(1, JSON.stringify(allPaths()));
  process.exit(0);
}
const out = {};
for (const p of wanted.length ? wanted : allPaths()) {
  const page = getPage(p);
  if (!page) throw new Error(`no page at ${p}`);
  if (wanted.length || !page.template || page.template.type === 'live') out[p] = pageHtml(page.id);
}
fs.writeFileSync(1, JSON.stringify(out));
