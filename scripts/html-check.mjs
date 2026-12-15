#!/usr/bin/env node
// Proof that a refactor changed nothing on the pages (docs/rebuild-plan.md).
//
//   node scripts/html-check.mjs snapshot <base-url> [file]   save the HTML of every page (normalized)
//   node scripts/html-check.mjs compare  <base-url> [file]   list every page whose HTML is different, with the first change
//
// Pages: every URL in <base>/sitemap.xml plus every page in .next/prerender-manifest.json. Build-specific parts
// (Next.js chunk names, build id, the inline flight data that repeats the page) are removed before comparing, so two
// builds of the same code give the same result. Use it for refactors that must not change the output, like moving code
// to TypeScript or into components. Exit code 1 when anything differs.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const [mode, base = 'http://localhost:3000', file = 'qa/html-snapshot.json'] = process.argv.slice(2);
if (!['snapshot', 'compare'].includes(mode)) {
  console.error('usage: node scripts/html-check.mjs snapshot|compare <base-url> [file]');
  process.exit(2);
}
const BASE = base.replace(/\/$/, '');

function normalize(html) {
  return html
    .replace(/<script\b[^>]*>self\.__next_f\.push[\s\S]*?<\/script>/g, '') // React flight data: the page once more
    .replace(/\/_next\/static\/[^"' )]+/g, '/_next/static/X') // chunk and css file names
    .replace(/"buildId":"[^"]+"/g, '"buildId":"X"')
    .replace(/^<!DOCTYPE html><!--[\w-]+-->/, '<!DOCTYPE html>') // build id
    .replace(/<link rel="preload" as="script"[^>]*>/g, '')
    .replace(/<script src="\/_next\/static\/X"[^>]*><\/script>/g, '')
    .replace(/<!--\$-->|<!--\/\$-->|<!-- -->/g, '');
}

async function paths() {
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  const list = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  if (existsSync('.next/prerender-manifest.json')) {
    const routes = Object.keys(JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8')).routes);
    for (const r of routes) if (!/^\/(wp-|api\/|_)|\.(json|xml|txt)$/.test(r)) list.push(r.endsWith('/') ? r : r + '/');
  }
  return [...new Set(list)].sort();
}

const list = await paths();
const pages = {};
let i = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (i < list.length) {
    const p = list[i++];
    try {
      const res = await fetch(BASE + p, { redirect: 'manual' });
      pages[p] = res.status === 200 ? normalize(await res.text()) : `STATUS ${res.status}`;
    } catch (e) {
      pages[p] = `ERROR ${e.cause?.code || e.message}`;
    }
  }
}));

if (mode === 'snapshot') {
  writeFileSync(file, JSON.stringify(pages));
  console.log(`${Object.keys(pages).length} pages saved to ${file}`);
} else {
  const before = Object.fromEntries(Object.entries(JSON.parse(readFileSync(file, 'utf8'))).map(([p, h]) => [p, normalize(h)]));
  const diffs = [];
  for (const p of new Set([...Object.keys(before), ...Object.keys(pages)])) {
    const a = before[p];
    const b = pages[p];
    if (a === b) continue;
    if (a === undefined || b === undefined) {
      diffs.push(`${p}  ${a === undefined ? 'new page' : 'page gone'}`);
      continue;
    }
    let n = 0;
    while (n < a.length && a[n] === b[n]) n++;
    diffs.push(`${p}  first change at ${n}:\n    before: ${JSON.stringify(a.slice(Math.max(0, n - 60), n + 120))}\n    after:  ${JSON.stringify(b.slice(Math.max(0, n - 60), n + 120))}`);
  }
  console.log(`${Object.keys(pages).length} pages, ${diffs.length} different`);
  diffs.slice(0, 15).forEach((d) => console.log(d));
  process.exit(diffs.length ? 1 : 0);
}
