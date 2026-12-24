// The office sites' city pages (owner, 2026-12-23): every city page lives under the office site that serves it,
// /<office>/cities/<slug>/, and each office's /<office>/cities/ lists only its own cities. Which office serves a city is
// set in content/city-regions.json. A city's data stays in the file of its old address (content/city-pages/, the CMS
// records), so the CMS keeps editing the same entry: only the address changes, and the old one redirects (301).
// Plain Node (no "@/" imports): next.config.mjs reads it for the redirects.
import fs from 'node:fs';
import path from 'node:path';

const FILE = path.join(process.cwd(), 'content', 'city-regions.json');
const { cities } = JSON.parse(fs.readFileSync(FILE, 'utf8'));

/** Every moved city: its old address, new address, office and name */
export const regionCities = Object.entries(cities).map(([from, c]) => ({
  from,
  path: `/${c.office}/cities/${c.slug}/`,
  office: c.office,
  slug: c.slug,
  name: c.name,
}));

const byOld = new Map(regionCities.map((c) => [c.from, c]));
const byNew = new Map(regionCities.map((c) => [c.path, c]));
for (const c of regionCities) {
  if (byOld.get(c.from) !== c || byNew.get(c.path) !== c) throw new Error(`content/city-regions.json: two cities at ${c.path}`);
  if (!/^\/(reno\/)?cities\/[^/]+\/$/.test(c.from)) throw new Error(`content/city-regions.json: ${c.from} is not a city page address`);
}

/** The new address of an old city address, or undefined */
export const newCityPath = (p) => byOld.get(p)?.path;
/** The city at a new address: { from, path, office, slug, name }, or undefined */
export const regionCity = (p) => byNew.get(p);
/** The cities an office serves, by name */
export const citiesOf = (office) => regionCities.filter((c) => c.office === office).sort((a, b) => a.name.localeCompare(b.name));
/** The offices that have city pages */
export const regionOffices = [...new Set(regionCities.map((c) => c.office))];

// an old city address in a link or a full address: /cities/x/, /reno/cities/x/, https://imkatconstruction.com/cities/x/
const OLD = /(https?:\/\/(?:www\.)?imkatconstruction\.com)?(\/(?:reno\/)?cities\/[^/"'?#\s<>]+\/?)(?=[?#"'\s<>)]|$)/g;
const norm = (p) => (p.endsWith('/') ? p : `${p}/`);
/** Text with every old city address replaced by the new one (links, full addresses in structured data) */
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

/** 301s from every old city address to the new one (next.config.mjs) */
export const cityRedirects = () => regionCities.map((c) => ({ source: c.from, destination: c.path, permanent: true }));
