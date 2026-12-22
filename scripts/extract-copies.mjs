#!/usr/bin/env node
// Turns the project, model and blog pages copied from live into data. tools/recapture.py puts a page's HTML into
// content/wp/html/; this reads it, writes what it holds and removes the HTML, which nothing else reads:
//   content/project-pages/, content/model-pages/, content/blog-posts/   the values the CMS edits
//   content/page-copies/                                               the rest: photo sizes, related cards, classes
//
//   node scripts/extract-copies.mjs                      every such page that has HTML there
//   node scripts/extract-copies.mjs --check              the same without writing or removing anything
//   node scripts/extract-copies.mjs --reset <path> ...   also take the values of these pages from live again
//
// A page that has a values file already keeps it: the values that differ from live are listed, and --reset takes live's.
// It stops on a page the data would not describe completely.
import './livepages/site-imports.mjs?live';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const args = process.argv.slice(2);
const check = args.includes('--check');
const reset = new Set(args.includes('--reset') ? args.filter((a) => a.startsWith('/')) : []);
const categories = json('content/blog-categories.json');
// drawn from content/live-pages/, edited there
const live = new Set(readdirSync('content/live-pages', { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) => readdirSync(`content/live-pages/${d.name}`).map((f) => json(`content/live-pages/${d.name}/${f}`).path)));
const template = json('content/templates/post-page.json');
const shared = new Set(Object.values(template).map((t) => t.sharedFrom).filter(Boolean));

const changes = (was, now) => Object.keys(was).filter((k) => JSON.stringify(was[k]) !== JSON.stringify(now[k]));
const KINDS = {
  posts: {
    is: (p, page) => /\bsingle-post\b/.test(page.bodyClass),
    values: 'content/blog-posts',
    async read(p, id, html) {
      const [{ readPostCopy }, { readPost }] = [await import('./pagecopies/post.ts'), await import('./pagecopies/postValues.mjs')];
      const values = readPost(html);
      if (!values) return null;
      // a featured post's badge says "Featured Blog"
      values.category ||= categories[p.replace(/^\/reno\//, '/')];
      if (!values.category) throw new Error('no category in content/blog-categories.json');
      const drawn = live.has(p);
      return { copy: readPostCopy(p, id, html, values.category, drawn, shared.has(p)), values: drawn ? null : values };
    },
  },
  projects: {
    is: (p) => /^(\/reno)?\/project\/[a-z0-9-]+\/$/.test(p),
    values: 'content/project-pages',
    async read(p, id, html) {
      const [{ readProjectCopy }, { readProject }] = [await import('./pagecopies/project.ts'), await import('./pagecopies/projectValues.mjs')];
      return { copy: readProjectCopy(p, id, html), values: readProject(html) };
    },
  },
  models: {
    is: (p) => /^(\/reno)?\/models\/[a-z0-9-]+\/$/.test(p),
    values: 'content/model-pages',
    async read(p, id, html) {
      const [{ readModelCopy }, { readModel }] = [await import('./pagecopies/model.ts'), await import('./pagecopies/modelValues.mjs')];
      const sheet = `public/wp/${p.startsWith('/reno/') ? 'reno/' : ''}css/p/${id.split('/').pop()}.css`;
      const css = existsSync(sheet) ? readFileSync(sheet, 'utf8') : '';
      return { copy: readModelCopy(p, id, html, css), values: readModel(html, css) };
    },
  },
};
const write = (f, data) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, JSON.stringify(data, null, 2) + '\n'); };

for (const [kind, k] of Object.entries(KINDS)) {
  let read = 0;
  for (const [site, list] of [['main', 'content/wp/pages.json'], ['reno', 'content/wp/pages-reno.json']])
    for (const [p, page] of Object.entries(json(list))) {
      if (!k.is(p, page)) continue;
      const slug = p.split('/').filter(Boolean).pop();
      const out = `content/page-copies/${kind}/${site}/${slug}.json`;
      const from = `content/wp/html/${page.id}.html`;
      if (!existsSync(from)) {
        if (!existsSync(out)) throw new Error(`${p}: neither ${from} nor ${out} is there`);
        continue;
      }
      let found;
      try { found = await k.read(p, page.id, readFileSync(from, 'utf8')); } catch (e) { throw new Error(`${p} (${from}): ${e.message}`); }
      if (!found?.copy) throw new Error(`${p} (${from}): not a page of the live layout`);
      read++;
      const values = `${k.values}/${site}/${slug}.json`;
      const keep = found.values && existsSync(values) && !reset.has(p);
      if (keep) {
        const differ = changes(found.values, json(values));
        if (differ.length) console.log(`${p} differs from live: ${differ.join(', ')}`);
      }
      if (check) continue;
      write(out, found.copy);
      if (found.values && !keep) write(values, { path: p, file: from, ...found.values });
      // the page drawn from content/live-pages/ is still read there (lib/content.js)
      if (!live.has(p)) rmSync(from);
    }
  console.log(`${kind}: ${read} pages read${check ? '' : ' and written as data'}`);
}
