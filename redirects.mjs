// Old URLs that pages still link to (or Google still has) but that have no page on this site.
// Kept apart from next.config.mjs so adding one never collides with config changes.
import fs from 'node:fs';
import { officeSites as offices } from './lib/franchises.mjs';
import { takenOff, takenOffRedirects } from './lib/takenOff.mjs';

const both = (from, to, permanent) => [
  { source: from, destination: to, permanent },
  { source: '/reno' + from, destination: '/reno' + to, permanent },
];

// Pages that still exist on the live WordPress site but have no page of their own here.
// Temporary (307), so the original URLs can come back once their pages exist.
const noPageHere = [
  ...both('/packages/', '/interior/', false),
  ...both('/category/:slug/', '/blog/', false),
  ...both('/author/:slug/', '/blog/', false),
];

// WordPress model categories -> the matching model list page
const modelCategories = [
  ...both('/model_category/1-bedroom-adu-model/', '/1-bedroom-adu-model/', true),
  ...both('/model_category/2-bedroom-adu-model/', '/2-bedroom-adu-models/', true),
  ...both('/model_category/3-bedroom-adu-model/', '/3-bedroom-adu-models/', true),
  ...both('/model_category/duplex-adu-model/', '/duplex-adu-models/', true),
  ...both('/model_category/studio-model/', '/models/model-s1/', true), // the only studio model
];

// Reno copies of blog posts link to California cities, which only exist on the main site
const californiaCities = ['san-jose', 'sacramento', 'elk-grove', 'san-francisco', 'oakland', 'berkeley', 'mountain-view', 'richmond', 'sebastopol'].map(
  (city) => ({ source: `/reno/cities/${city}-adu-builder/`, destination: `/cities/${city}-adu-builder/`, permanent: true }),
);

const misc = [
  ...both('/contact/', '/contact-us/', true),
  ...both('/financing-2/', '/adu-finance/', true),
  ...both('/garage-conversion/', '/', true), // as on the live site; the guide is /garage-conversion-cost-…/
  { source: '/reno/imkhome/', destination: '/reno/', permanent: true }, // an old copy of the Sacramento home page
  // the main-site URL has a Cyrillic "с" in "сalifornia"; the Reno guide has its own address
  { source: '/reno/garage-conversion-cost-%D1%81alifornia/', destination: '/reno/garage-conversion-cost-reno/', permanent: true },
];

// Published on the live WordPress site, found when all its pages were compared with this site (docs/live-site-comparison.md)
const liveOnly = [
  // two offers that have expired (July 31 and September 30, 2026)
  { source: '/promo/:slug/', destination: '/contact-us/', permanent: false },
  { source: '/:office(reno|sacramento|bay-area|san-jose|walnut-creek)/promo/:slug/', destination: '/contact-us/', permanent: false },
  { source: '/reno/general-landing-old/', destination: '/general-landing/', permanent: false },
  { source: '/reno/investment-landing-old/', destination: '/investment-landing/', permanent: false },
  // page 2 and up of the old lists: everything is on one page here
  ...both('/category/:slug/page/:n/', '/blog/', false),
  ...both('/blog/page/:n/', '/blog/', false),
  ...both('/models/page/:n/', '/models/', false),
  ...both('/project/page/:n/', '/project/', false),
  // the old sitemap, also linked in the footer of the old site
  { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/:office(reno|sacramento|bay-area|san-jose|walnut-creek)/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
];

// WordPress attachment pages linked from a photo gallery
const attachments = [
  ...both('/project/larch-adu/:photo(larch-ln-exterior-edit|inez-exterior-edit)/', '/project/larch-adu/', true),
  ...both('/:photo(grass-instead-of-dirt-image-mar-10-2026-1-2|chatgpt-image-feb-28-2026-zoom-out-request-1-2|fairway-dji-0377-1-scaled)/', '/adu-projects/', true),
];

// The live WordPress has separate office sites at /sacramento/, /walnut-creek/, /san-jose/ and /bay-area/.
// Local pages listed in content/franchises/*.json are served directly; everything else redirects permanently (308) to the
// same page on the main site, so search engines pass its ranking on. Should a local version be built later, add it to
// content/franchises/ and the redirect stops for that page.
// Cities without a page go to the city list for now (307), and start pointing at their own page as soon as
// one is added to content/wp/pages.json or content/extra/cities.json.
const pathsIn = (file) => Object.keys(JSON.parse(fs.readFileSync(new URL(file, import.meta.url), 'utf8')));
const localBuilt = (site) =>
  Object.keys(offices.find((f) => f.site === site)?.pages || {})
    .map((p) => p.replace(new RegExp(`^/${site}/`), '').replace(/\/$/, ''))
    .filter(Boolean);
// City, city-list and category addresses have their own rules below. Vercel can apply this catch-all before them
// (it sent /bay-area/cities/fremont-adu-builder/ to a missing page), so it must never match them.
const OWN_RULES = '(?:cities|city|category)/';
const localCatchAll = (site) => {
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const built = [...new Set(localBuilt(site).flatMap((s) => [s, encodeURI(s)]))].map(esc);
  const skip = [OWN_RULES, ...(built.length ? [`(?:${built.join('|')})/?$`] : [])].map((s) => `(?!${s})`).join('');
  return { source: `/${site}/:path(${skip}.+)/`, destination: '/:path/', permanent: true };
};
const cityPages = [...pathsIn('./content/wp/pages.json'), ...pathsIn('./content/extra/cities.json')]
  .map((p) => p.match(/^\/cities\/([^/]+)\/$/)?.[1])
  .filter(Boolean);
// Next.js allows 4096 characters per rule, so the cities are split into groups
const cityGroups = Array.from({ length: Math.ceil(cityPages.length / 60) }, (_, i) => cityPages.slice(i * 60, (i + 1) * 60).join('|'));
const office = '/:office(sacramento|bay-area)';
const newOffice = '/:office(walnut-creek|san-jose)';
const officeSites = [
  { source: `${office}/city/`, destination: '/cities/', permanent: true },
  { source: `${newOffice}/city/`, destination: '/cities/', permanent: false },
  { source: `${office}/cities/:city(fremont|rocklin|saratoga)-adu-builder/`, destination: '/cities/:city/', permanent: true },
  { source: `${newOffice}/cities/:city(fremont|rocklin|saratoga)-adu-builder/`, destination: '/cities/:city/', permanent: false },
  ...cityGroups.map((group) => ({ source: `${office}/cities/:city(${group})/`, destination: '/cities/:city/', permanent: true })),
  ...cityGroups.map((group) => ({ source: `${newOffice}/cities/:city(${group})/`, destination: '/cities/:city/', permanent: false })),
  { source: `${office}/cities/:city/`, destination: '/cities/', permanent: false },
  { source: `${newOffice}/cities/:city/`, destination: '/cities/', permanent: false },
  { source: `${office}/category/:slug/`, destination: '/blog/', permanent: true },
  { source: `${newOffice}/category/:slug/`, destination: '/blog/', permanent: true },
  // every office site, also a new franchise (content/franchises/)
  ...offices.map((f) => localCatchAll(f.site)),
];

// Ad landing pages: old versions, and /reno/ copies of pages that only exist on the main site
const landing = JSON.parse(fs.readFileSync(new URL('./content/landing/redirects.json', import.meta.url), 'utf8')).map((r) => ({ ...r, permanent: false }));

// The redirects made in the CMS (screen "Redirects", cms/src/globals/Redirects.ts): [{ "from": "/old/", "to": "/new/" }],
// whole addresses only, no patterns. The CMS checks each one against the pages and the rules above. They stand last, so a
// rule in code is never changed by one. A page that was taken off the website later leads to its list, in one step.
const OWN = 'content/settings/redirects.json';
const own = JSON.parse(fs.readFileSync(new URL(`./${OWN}`, import.meta.url), 'utf8')).map(({ from, to }) => {
  for (const p of [from, to]) if (!/^\/(?!\/)[^\s:*+?(){}\\#%"'<>]*$/.test(p)) throw new Error(`${OWN}: ${JSON.stringify(p ?? '')} is not an address such as /old-page/`);
  if (from.toLowerCase() === to.toLowerCase()) throw new Error(`${OWN}: ${from} leads to itself`);
  return { source: encodeURI(from), destination: encodeURI(takenOff.get(to) ?? to), permanent: !takenOff.has(to) };
});

// first the projects, events and posts taken off the website in the CMS
export const legacyRedirects = [...takenOffRedirects(), ...landing, ...liveOnly, ...officeSites, ...noPageHere, ...modelCategories, ...californiaCities, ...misc, ...attachments, ...own];
