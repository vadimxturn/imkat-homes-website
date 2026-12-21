// The office franchises: one file each in content/franchises/<id>.json, format in docs/cms-franchise-plan.md (shared
// with the CMS). Read from the folder, so a new file is a new office site at /<id>/, drawn with the office template
// (lib/localSites.js). "hidden": true builds none of its pages. Reno has no file: its own pages and settings stay in
// content/extra/ and content/settings/sites.json.
// Plain Node (no "@/" imports): redirects.mjs and scripts/check-franchises.mjs read it too.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'content', 'franchises');
// the order the site listed the first four offices in before this folder (kept so no page changes); new ones follow by id
const FIRST = ['walnut-creek', 'san-jose', 'sacramento', 'bay-area'];
const rank = (id) => (FIRST.includes(id) ? FIRST.indexOf(id) : FIRST.length);

export const franchises = fs
  .readdirSync(DIR)
  .filter((f) => f.endsWith('.json'))
  .map((f) => {
    const id = f.slice(0, -5);
    const data = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    if (!/^[a-z0-9-]+$/.test(id) || data.site !== id) throw new Error(`content/franchises/${f}: "site" must be "${id}" (lower case letters, digits and -)`);
    // IMKAT holds a California licence only (CLAUDE.md: never a Nevada licence), and the office template is the main
    // site's pages, which state it on 188 pages. shortcut: no licence-free copy yet, add one before an office outside California.
    if (data.address?.addressRegion && data.address.addressRegion !== 'CA') throw new Error(`content/franchises/${f}: an office site outside California would show the California licence`);
    return data;
  })
  .sort((a, b) => rank(a.site) - rank(b.site) || a.site.localeCompare(b.site));

/** The franchises whose pages the site builds */
export const officeSites = franchises.filter((f) => !f.hidden);
