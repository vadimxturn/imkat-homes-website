#!/usr/bin/env node
// Writes the editable values of every finished-project page into content/project-pages/<site>/<slug>.json. The CMS edits
// these files, and the site puts a value into the stored page where it differs (lib/data/projectEdits.ts).
//
//   node scripts/extract-project-pages.mjs           add files for new project pages; existing files are not touched
//   node scripts/extract-project-pages.mjs --check   list the values that differ from the stored page (edits made in the CMS)
//   node scripts/extract-project-pages.mjs --reset <path> ...   take the values of these pages from the stored page again
//
// After copying a project from live again (tools/recapture.py) run --check, then --reset where the live text is to be kept.
// It stops on a page whose values it cannot read, change and put back exactly.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { projectChanges, readProject, writeProject } from '../lib/html/projectFields.mjs';

const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const PROJECT = /^(\/reno)?\/project\/([a-z0-9-]+)\/$/;
const [mode, ...only] = process.argv.slice(2);
let total = 0, added = 0, edited = 0;
for (const list of ['content/wp/pages.json', 'content/wp/pages-reno.json'])
  for (const [path, { id }] of Object.entries(json(list))) {
    const m = path.match(PROJECT);
    if (!m) continue;
    const file = `content/wp/html/${id}.html`;
    const html = readFileSync(file, 'utf8');
    const stop = (why) => { console.error(`${path} (${file}): ${why}`); process.exit(1); };
    const fields = readProject(html);
    if (!fields) stop('not a project page of the live layout');
    if (!fields.topPhotos.length || !fields.gallery.length) stop('no photos found');
    // proof that each value can be changed, and changed back
    const other = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, Array.isArray(v) ? v.map((p, i) => (i % 2 ? p : { url: `https://example.com/new-${k}-${i}.jpg`, alt: `new & "${i}"` })) : v && `${v} x`]));
    other.gallery.push({ url: 'https://example.com/added.jpg', alt: 'added' });
    const there = readProject(writeProject(html, other));
    if (projectChanges(there, other).length) stop(`cannot write ${projectChanges(there, other)}`);
    if (projectChanges(readProject(writeProject(writeProject(html, other), fields)), fields).length) stop('does not come back the same');
    if (writeProject(html, fields) !== html) stop('changes the page without an edit');
    total++;

    const out = `content/project-pages/${m[1] ? 'reno' : 'main'}/${m[2]}.json`;
    if (existsSync(out) && !(mode === '--reset' && only.includes(path))) {
      const changed = projectChanges(fields, json(out));
      if (changed.length) { edited++; console.log(`${path} differs from the stored page: ${changed.join(', ')}`); }
      continue;
    }
    if (mode === '--check') { console.log(`${path} has no data file yet`); continue; }
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, JSON.stringify({ path, file, ...fields }, null, 2) + '\n');
    added++;
  }
console.log(`${total} project pages: ${added} files written, ${edited} edited since the copy`);
