#!/usr/bin/env node
// Writes the editable values of every model plan page into content/model-pages/<site>/<slug>.json. The CMS edits these
// files, and the site puts a value into the stored page where it differs (lib/data/modelEdits.ts).
//
//   node scripts/extract-model-pages.mjs           add files for new model pages; existing files are not touched
//   node scripts/extract-model-pages.mjs --check   list the values that differ from the stored page (edits made in the CMS)
//   node scripts/extract-model-pages.mjs --reset <path> ...   take the values of these pages from the stored page again
//
// After copying a model from live again (tools/recapture.py) run --check, then --reset where the live text is to be kept.
// It stops on a page whose values it cannot read, change and put back exactly.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { modelChanges, readModel, writeModel } from '../lib/html/modelFields.mjs';

const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const MODEL = /^(\/reno)?\/models\/([a-z0-9-]+)\/$/;
const [mode, ...only] = process.argv.slice(2);
let total = 0, added = 0, edited = 0;
for (const list of ['content/wp/pages.json', 'content/wp/pages-reno.json'])
  for (const [path, { id }] of Object.entries(json(list))) {
    const m = path.match(MODEL);
    if (!m) continue;
    const file = `content/wp/html/${id}.html`;
    const html = readFileSync(file, 'utf8');
    const sheet = `public/wp/${m[1] ? 'reno/' : ''}css/p/${id.split('/').pop()}.css`;
    const css = existsSync(sheet) ? readFileSync(sheet, 'utf8') : '';
    const stop = (why) => { console.error(`${path} (${file}): ${why}`); process.exit(1); };
    const fields = readModel(html, css);
    if (!fields) stop('not a model page of the live layout');
    for (const [k, v] of Object.entries(fields)) if (k !== 'floorPlan' && !v.length) stop(`no ${k}`);
    // proof that each value can be changed, and changed back
    const other = {
      ...Object.fromEntries(Object.entries(fields).filter(([, v]) => typeof v === 'string').map(([k, v]) => [k, `${v} x`])),
      introHtml: `${fields.introHtml}<p>x</p>`, designerUrl: 'https://contradovip.com/new/', heroPhoto: 'https://example.com/hero.webp',
      floorPlan: { url: 'https://example.com/plan.webp', alt: 'new & "plan"' },
      styles: [...fields.styles.slice(1), { name: 'New & "x"', url: 'https://example.com/new.webp' }],
    };
    const there = readModel(writeModel(html, other, css), css);
    if (modelChanges(there, other).length) stop(`cannot write ${modelChanges(there, other)}`);
    if (modelChanges(readModel(writeModel(writeModel(html, other, css), fields, css), css), fields).length) stop('does not come back the same');
    if (writeModel(html, fields, css) !== html) stop('changes the page without an edit');
    total++;

    const out = `content/model-pages/${m[1] ? 'reno' : 'main'}/${m[2]}.json`;
    if (existsSync(out) && !(mode === '--reset' && only.includes(path))) {
      const changed = modelChanges(fields, json(out));
      if (changed.length) { edited++; console.log(`${path} differs from the stored page: ${changed.join(', ')}`); }
      continue;
    }
    if (mode === '--check') { console.log(`${path} has no data file yet`); continue; }
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, JSON.stringify({ path, file, ...fields }, null, 2) + '\n');
    added++;
  }
console.log(`${total} model pages: ${added} files written, ${edited} edited since the copy`);
