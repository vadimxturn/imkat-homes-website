// The projects, events and blog posts taken off the website in the CMS ("Take off the website"): "hidden": true in their
// file (content/project-pages/, content/event-pages/, content/blog-posts/) or entry (content/extra/reno-posts.json).
// Nothing is deleted. While one is off, its page is not built (lib/content.js), its cards are not shown
// (lib/data/takenOff.ts and the functions here), and its address leads to the list of its site (redirects.mjs).
// Plain Node (no "@/" imports): redirects.mjs reads it.
import fs from 'node:fs';
import path from 'node:path';
import { franchises } from './franchises.mjs';

const DIR = path.join(process.cwd(), 'content');
const LISTS = { 'project-pages': '/adu-projects/', 'event-pages': '/events/', 'blog-posts': '/blog/' };
const read = (...file) => JSON.parse(fs.readFileSync(path.join(DIR, ...file), 'utf8'));

/** The address of every entry that is off, and the list it leads to @type {Map<string, string>} */
export const takenOff = new Map();
for (const [folder, list] of Object.entries(LISTS))
  for (const site of ['main', 'reno'])
    for (const f of fs.readdirSync(path.join(DIR, folder, site)).filter((x) => x.endsWith('.json'))) {
      const e = read(folder, site, f);
      if (e.hidden) takenOff.set(e.path, site === 'reno' ? `/reno${list}` : list);
    }
for (const e of read('extra', 'reno-posts.json')) if (e.hidden) takenOff.set(e.path, '/reno/blog/');

const OFFICE = new RegExp(`^/(?:${franchises.map((f) => f.site).join('|')})(?=/)`);
/** The address of the entry a link leads to, also from the full address or through an office site @param {string} href */
export function entryPath(href) {
  const p = href.replace(/^https?:\/\/(?:www\.)?imkatconstruction\.com/, '').replace(/[?#].*$/, '');
  return (p.endsWith('/') ? p : `${p}/`).replace(OFFICE, '');
}
/** Whether a link leads to an entry that is off @param {string} href */
export const isTakenOff = (href) => takenOff.size > 0 && takenOff.has(entryPath(href));

/** Temporary redirects (307) from the addresses that are off to their lists (redirects.mjs): a browser remembers a permanent
 *  one, and an entry that is put back would stay unreachable for people who came before */
export const takenOffRedirects = () => [...takenOff].map(([source, destination]) => ({ source, destination, permanent: false }));

const CARD = /<div class="(?:project-card-wrap(?:-mg)?|project-item(?:-mg)?|event-card|slide-item)"[^>]*>|<article>/g;
/** Stored HTML without the project, event and post cards of the entries that are off @param {string} html */
export function withoutOffCards(html) {
  if (!takenOff.size || !/project-item|event-card|slide-item|<article>/.test(html)) return html;
  // commented-out tags in the captured cards do not count
  const clean = html.replace(/<!--[\s\S]*?-->/g, (c) => ' '.repeat(c.length));
  let out = '';
  let done = 0;
  CARD.lastIndex = 0;
  for (let m; (m = CARD.exec(clean)); ) {
    const tags = m[0] === '<article>' ? /<(\/?)article\b[^>]*>/g : /<(\/?)div\b[^>]*>/g;
    tags.lastIndex = CARD.lastIndex;
    let end = 0;
    for (let depth = 1, t; (t = tags.exec(clean)); ) if (!(depth += t[1] ? -1 : 1)) { end = tags.lastIndex; break; }
    const link = end && clean.slice(m.index, end).match(/<a\b[^>]*\bhref="([^"]+)"/)?.[1];
    if (!link || !isTakenOff(link)) continue;
    out += html.slice(done, m.index);
    done = CARD.lastIndex = end;
  }
  return done ? out + html.slice(done) : html;
}
