#!/usr/bin/env node
// Writes the editable values of every blog post copied from live into content/blog-posts/<main|reno>/<slug>.json. The CMS
// edits these files (Blog) and lib/data/posts.ts puts them into the site. A post made in the CMS has a file there without
// a stored page ("file"). The 20 Reno guide articles are not here: they are content/extra/reno-posts.json.
//
//   node scripts/extract-blog-posts.mjs           add files for new posts; existing files are not touched
//   node scripts/extract-blog-posts.mjs --check   list the values that differ from the copy (edits made in the CMS)
//   node scripts/extract-blog-posts.mjs --reset <path> ...   take the values of these posts from the copy again
//
// After copying a post from live again (tools/recapture.py) run --check, then --reset for that post if the live text is
// the one to keep.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { navOf, articleOf, partsOf, postChanges, readPost } from '../lib/html/postFields.mjs';

const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const [mode, ...only] = process.argv.slice(2);
const categories = json('content/blog-categories.json');
// drawn from content/live-pages/, edited there
const live = new Set(readdirSync('content/live-pages', { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) => readdirSync(`content/live-pages/${d.name}`).map((f) => json(`content/live-pages/${d.name}/${f}`).path)));

let total = 0, added = 0, edited = 0;
for (const [site, list] of [['main', 'content/wp/pages.json'], ['reno', 'content/wp/pages-reno.json']]) {
  for (const [path, page] of Object.entries(json(list))) {
    if (!/\bsingle-post\b/.test(page.bodyClass) || live.has(path)) continue;
    total++;
    const file = `content/wp/html/${page.id}.html`;
    const stop = (why) => { console.error(`${path} (${file}): ${why}`); process.exit(1); };
    const fields = readPost(readFileSync(file, 'utf8'));
    if (!fields) stop('not a blog post of the live layout');
    // written again from its parts, the article reads the same
    if (JSON.stringify(partsOf(articleOf(fields.parts), navOf(fields.parts))) !== JSON.stringify(fields.parts)) stop('its article does not come back the same');
    // a featured post's badge says "Featured Blog"
    fields.category ||= categories[path.replace(/^\/reno\//, '/')] ?? stop('no category in content/blog-categories.json');

    const out = `content/blog-posts/${site}/${path.split('/').filter(Boolean).pop()}.json`;
    if (existsSync(out) && !(mode === '--reset' && only.includes(path))) {
      const changed = postChanges(fields, json(out));
      if (changed.length) { edited++; console.log(`${path} differs from the copy: ${changed.join(', ')}`); }
      continue;
    }
    if (mode === '--check') { console.log(`${path} has no data file yet`); continue; }
    mkdirSync(`content/blog-posts/${site}`, { recursive: true });
    writeFileSync(out, JSON.stringify({ path, file, ...fields }, null, 2) + '\n');
    added++;
  }
}
console.log(`${total} blog posts: ${added} files written, ${edited} edited since the copy`);
