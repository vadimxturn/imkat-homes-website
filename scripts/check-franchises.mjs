#!/usr/bin/env node
// Checks every franchise file (content/franchises/<id>.json) before a build: node scripts/check-franchises.mjs
// lib/franchises.mjs already stops on a wrong "site" or an office outside California; this checks the rest.
// Exit code 1 on any problem.
import fs from 'node:fs';
import { franchises } from '../lib/franchises.mjs';

const mainPages = new Set(Object.keys(JSON.parse(fs.readFileSync('content/wp/pages.json', 'utf8'))));
const problems = [];
for (const f of franchises) {
  const bad = (msg) => problems.push(`content/franchises/${f.site}.json: ${msg}`);
  const home = `/${f.site}/`;
  if (!f.name) bad('no "name"');
  if (!/^\(\d{3}\) \d{3}-\d{4}$/.test(f.phone || '')) bad('"phone" must look like "(925) 940-3904"');
  if (f.tel !== (f.phone || '').replace(/\D/g, '')) bad('"tel" must be the digits of "phone"');
  if (!f.areaServed?.length) bad('no "areaServed"');
  if (!f.pages?.[home]) bad(`no home page "${home}" in "pages"`);
  for (const [p, spec] of Object.entries(f.pages || {})) {
    if (!p.startsWith(home) || !p.endsWith('/')) bad(`page "${p}" must start with "${home}" and end with "/"`);
    if (!mainPages.has(spec.mainPath)) bad(`page "${p}": "mainPath" "${spec.mainPath}" is not a main-site page`);
    for (const key of ['title', 'description']) if (!spec[key]) bad(`page "${p}" has no "${key}"`);
    if (/nevada licen|NV licen/i.test(JSON.stringify(spec))) bad(`page "${p}" names a Nevada licence`);
  }
}
for (const p of problems) console.error(p);
console.log(`${franchises.length} franchises (${franchises.filter((f) => f.hidden).length} hidden), ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
