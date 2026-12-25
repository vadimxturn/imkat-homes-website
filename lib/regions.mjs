// The office sites' city pages (owner, 2026-12-23): every city page lives under the office site that serves it,
// /<office>/cities/<slug>/, and each office's /<office>/cities/ lists only its own cities. Which office serves a city is
// set in content/city-regions.json. A city's data stays in the file of its old address (content/city-pages/, the CMS
// records), so the CMS keeps editing the same entry: only the address changes, and the old one redirects (301).
// A city moved to another office (CMS45, "Regional Office" in the CMS) keeps the office addresses it had in `before`,
// such as ["/sacramento/cities/davis/"]: each of them redirects straight to its address of now.
// Plain Node (no "@/" imports): next.config.mjs reads it for the redirects.
import fs from 'node:fs';
import path from 'node:path';

const FILE = path.join(process.cwd(), 'content', 'city-regions.json');
const { cities } = JSON.parse(fs.readFileSync(FILE, 'utf8'));

/** Every moved city: its old address, new address, office, name and the office addresses it had before */
export const regionCities = Object.entries(cities).map(([from, c]) => ({
  from,
  path: `/${c.office}/cities/${c.slug}/`,
  office: c.office,
  slug: c.slug,
  name: c.name,
  before: c.before ?? [],
}));

// every address a city had: its old one and those in `before`
const byOld = new Map(regionCities.flatMap((c) => [c.from, ...c.before].map((p) => [p, c])));
const byNew = new Map(regionCities.map((c) => [c.path, c]));
for (const c of regionCities) {
  if (byOld.get(c.from) !== c || byNew.get(c.path) !== c) throw new Error(`content/city-regions.json: two cities at ${c.path}`);
  if (!/^\/(reno\/)?cities\/[^/]+\/$/.test(c.from)) throw new Error(`content/city-regions.json: ${c.from} is not a city page address`);
  for (const p of c.before) {
    if (!/^\/[a-z0-9-]+\/cities\/[a-z0-9-]+\/$/.test(p)) throw new Error(`content/city-regions.json: ${p} in "before" of ${c.from} is not an office's city address`);
    // two pages for one address, or a redirect that never ends
    if (byOld.get(p) !== c || byNew.has(p)) throw new Error(`content/city-regions.json: ${p} in "before" of ${c.from} is also the address of a city`);
  }
}

/** The address of now for an address a city had before, or undefined */
export const newCityPath = (p) => byOld.get(p)?.path;
/** The city at a new address: { from, path, office, slug, name }, or undefined */
export const regionCity = (p) => byNew.get(p);
/** The cities an office serves, by name */
export const citiesOf = (office) => regionCities.filter((c) => c.office === office).sort((a, b) => a.name.localeCompare(b.name));
/** The offices that have city pages */
export const regionOffices = [...new Set(regionCities.map((c) => c.office))];

// an old city address in a link or a full address: /cities/x/, /reno/cities/x/, https://imkatconstruction.com/cities/x/,
// or an office address in `before`. Never the end of a new address: /cities/rocklin/ is an old address, but the one in
// /sacramento/cities/rocklin/ is not (it became /sacramento/sacramento/cities/rocklin/)
const BEFORE = regionCities.flatMap((c) => c.before.map((p) => `${p.slice(0, -1)}|`)).join('');
const OLD = new RegExp(`(?<![\\w-])(https?://(?:www\\.)?imkatconstruction\\.com)?((?:${BEFORE}/(?:reno/)?cities/[^/"'?#\\s<>]+)/?)(?=[?#"'\\s<>)]|$)`, 'g');
const norm = (p) => (p.endsWith('/') ? p : `${p}/`);
/** Text with every earlier city address replaced by the one of now (links, full addresses in structured data) */
export function withRegionLinks(text) {
  if (typeof text !== 'string' || !text.includes('cities/')) return text;
  return text.replace(OLD, (all, origin, p) => {
    const to = byOld.get(norm(p))?.path;
    return to ? `${origin || ''}${to}` : all;
  });
}

/** The same for every string of a piece of data, except its own address fields */
const KEEP = new Set(['path', 'copiedFrom', 'like', 'from']);
export function withRegionLinksDeep(value) {
  if (typeof value === 'string') return withRegionLinks(value);
  if (Array.isArray(value)) return value.map(withRegionLinksDeep);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, KEEP.has(k) ? v : withRegionLinksDeep(v)]));
  return value;
}

/** 301s from every address a city had before to the one of now, in one step (next.config.mjs) */
export const cityRedirects = () => [...byOld].map(([source, c]) => ({ source, destination: c.path, permanent: true }));
