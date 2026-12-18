#!/usr/bin/env node
// Writes the editable values of every event page copied from live into content/event-pages/<site>/<slug>.json. The CMS
// edits these files; the site puts a value into the page only where it differs from the copy (lib/data/eventEdits.ts).
//
//   node scripts/extract-event-pages.mjs           add files for new event pages; existing files are not touched
//   node scripts/extract-event-pages.mjs --check   list the values that differ from the copy (edits made in the CMS)
//   node scripts/extract-event-pages.mjs --reset <path> ...   take the values of these pages from the copy again
//
// After copying an event page from live again (tools/recapture.py) run --check, then --reset for that page if the
// live text is the one to keep. It stops on a page whose values it cannot read and write back exactly.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { eventChanges, readEvent, twinsDiffer, writeEvent } from '../lib/html/eventFields.mjs';

const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const EVENT = /^(\/reno)?\/events\/([a-z0-9-]+)\/$/;
const [mode, ...only] = process.argv.slice(2);

const pages = [];
for (const list of ['content/wp/pages.json', 'content/wp/pages-reno.json'])
  for (const [path, { id }] of Object.entries(json(list))) if (EVENT.test(path)) pages.push({ path, file: `content/wp/html/${id}.html` });
for (const [path, { file }] of Object.entries(json('content/extra/pages.json'))) if (EVENT.test(path)) pages.push({ path, file: `content/extra/${file}` });

let added = 0;
let edited = 0;
for (const { path, file } of pages) {
  const [, reno, slug] = path.match(EVENT);
  const html = readFileSync(file, 'utf8');
  const fields = readEvent(html);
  const stop = (why) => { console.error(`${path} (${file}): ${why}`); process.exit(1); };
  if (!fields) stop('not an event page of the live layout');
  if (twinsDiffer(html).length) stop(`computer and phone layout differ: ${twinsDiffer(html)}`);
  // proof that each value can be changed and changed back without touching anything else
  const other = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, k === 'photo' ? { ...v, alt: `${v.alt} x` } : v && `${v} x`]));
  const there = readEvent(writeEvent(html, other));
  if (eventChanges(there, other).length) stop(`cannot write ${eventChanges(there, other)}`);
  if (eventChanges(readEvent(writeEvent(writeEvent(html, other), fields)), fields).length) stop('does not come back the same');

  const out = `content/event-pages/${reno ? 'reno' : 'main'}/${slug}.json`;
  if (existsSync(out) && !only.includes(path)) {
    const changed = eventChanges(fields, json(out));
    if (changed.length) { edited++; console.log(`${path} differs from the copy: ${changed.join(', ')}`); }
    continue;
  }
  if (mode === '--check') { console.log(`${path} has no data file yet`); continue; }
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify({ path, file, ...fields }, null, 2) + '\n');
  added++;
}
console.log(`${pages.length} event pages: ${added} files written, ${edited} edited since the copy`);
