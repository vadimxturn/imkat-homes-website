// Every city page's content in one shape (types/city.ts), whatever file it comes from:
//   content/cities/cities.json        the 91 main-site city pages (session A's data)
//   content/extra/cities.json         the 141 pages from the old office sites
//   content/extra/reno-cities.json    the 26 Nevada pages under /reno/cities/
//   content/extra/city-details.json   "What You Can Build in …", by page address
// Each entry is checked when it is read: a missing field stops the build and names the file, the page and the field.
import mainData from '@/content/cities/cities.json';
import officeData from '@/content/extra/cities.json';
import renoData from '@/content/extra/reno-cities.json';
import detailsData from '@/content/extra/city-details.json';
import mainCards from '@/public/wp/cards.json';
import { getSite, withSiteRating } from '@/lib/data/sites';
import { byLength } from '@/lib/text/paragraphs';
import { nevadaText } from '@/lib/text/nevada';
import { list, num, optionalText, pagePath, record, text, textItem } from '@/lib/data/validate';
import type { City, NearbyCity } from '@/types/city';
import type { CityRules, PagePath } from '@/types/content';
import type { SiteSettings, Stat } from '@/types/site';
import { newCityPath, regionCity } from '@/lib/regions.mjs';
import { officeLocalizer } from '@/lib/localSites';
import { withMainPhone } from '@/lib/text/phone';

const KEEP = new Set(['path', 'site']);
const localDeep = (v: unknown, f: (s: string) => string): unknown =>
  typeof v === 'string' ? f(v) : Array.isArray(v) ? v.map((x) => localDeep(x, f)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, KEEP.has(k) ? x : localDeep(x, f)])) : v;

type Entry = Record<string, unknown>;

// Headings about rules get the general "plans that meet local code" points (main-site data only)
const RULES_HEADING = /regulat|rule|requirement|permit|approval|zoning|code/i;
// Reno photos stored on the site show the town, not one of our projects
const TOWN_PHOTO = /^\/wp\/img\/old\//;

const stat = (value: unknown, at: string): Stat => {
  const entry = record(value, at);
  return { value: text(entry, 'value', at), label: text(entry, 'label', at) };
};
const option = (value: unknown, at: string) => {
  const entry = record(value, at);
  return { title: text(entry, 'title', at), text: text(entry, 'text', at) };
};
const countyPlace = (county: string) => `${county} County`;

/** Shared fields of the California data files */
function californiaCity(path: PagePath, e: Entry, where: string, extra: Pick<City, 'hero' | 'trusted' | 'projects' | 'nearby'> & { checklist: boolean }): City {
  const name = text(e, 'name', where);
  const county = text(e, 'county', where);
  const place = countyPlace(county);
  const site = getSite('main');
  // a city of an office outside California (Phoenix) names its state
  const state = optionalText(e, 'state', where);
  return {
    path,
    site: 'main',
    name,
    county,
    place,
    cityPlace: `${name}, ${place}`,
    region: text(e, 'region', where),
    ...(state ? { state } : {}),
    mapQuery: `${name}, ${place}, ${state ?? site.state.code}`,
    hero: extra.hero,
    trusted: extra.trusted,
    options: { title: text(e, 'h_options', where), lead: text(e, 'options_lead', where), items: list(e, 'options', where, option) },
    estimate: { title: text(e, 'h_estimate', where), text: text(e, 'estimate', where) },
    rules: { title: text(e, 'h_rules', where), paragraphs: [text(e, 'regulations', where)], checklist: extra.checklist, local: localRules(path) },
    process: { title: text(e, 'h_process', where), text: text(e, 'process', where) },
    projects: extra.projects,
    reasons: { title: text(e, 'h_reasons', where), paragraphs: [text(e, 'reasons', where)] },
    nearby: extra.nearby,
    cta: { title: text(e, 'h_cta', where), text: text(e, 'cta', where) },
  };
}

function localRules(path: PagePath): Partial<CityRules> | undefined {
  const entry = withMainPhone(detailsData as Record<string, Partial<CityRules>>)[path];
  return entry && Object.values(entry).some(Boolean) ? entry : undefined;
}

// ---- the three sources

const mainEntries = withMainPhone(mainData as Entry[]).map((e, i) => {
  const where = `content/cities/cities.json[${i}]`;
  return [pagePath(e.path, `${where}.path`), e, where] as const;
});
const officeEntries = Object.entries(withMainPhone(officeData as Record<string, Entry>)).map(([p, e]) => [pagePath(p, 'content/extra/cities.json'), e, `content/extra/cities.json "${p}"`] as const);
const californiaNames = new Map<PagePath, string>([...mainEntries, ...officeEntries].map(([p, e, where]) => [p, text(e, 'name', where)]));

function nearbyFrom(e: Entry, where: string): NearbyCity[] {
  return list(e, 'nearby', where, (v, at) => pagePath(v, at))
    .filter((p) => californiaNames.has(p))
    .map((p) => ({ path: p, name: californiaNames.get(p)! }));
}

function fromMain(path: PagePath, e: Entry, where: string): City {
  const name = text(e, 'name', where);
  const state = optionalText(e, 'state', where) ?? getSite('main').state.code;
  return californiaCity(path, e, where, {
    hero: {
      // "heroAlt": a city of an office outside California shows a photo of a California project, and says so
      image: { src: text(e, 'hero', where), alt: optionalText(e, 'heroAlt', where) ?? `ADU built by IMKAT Homes near ${name}, ${state}` },
      title: text(e, 'h_hero', where),
      intro: text(e, 'intro', where),
      checks: list(e, 'hero_checks', where, textItem),
    },
    trusted: { title: text(e, 'h_trusted', where), text: text(e, 'trusted', where), stats: list(e, 'stats', where, stat) },
    projects: { text: text(e, 'projects_text', where) },
    nearby: nearbyFrom(e, where),
    checklist: RULES_HEADING.test(text(e, 'h_rules', where)),
  });
}

function fromOffice(path: PagePath, e: Entry, where: string): City {
  const site = getSite('main');
  const name = text(e, 'name', where);
  const hero = text(e, 'hero', where);
  // most of these photos show the town; the ones of our projects say so
  const ourProject = mainCards.projects.some((card) => card.html.includes(hero));
  const alt = ourProject ? `ADU built by IMKAT Homes near ${name}, ${site.state.code}` : optionalText(e, 'heroAlt', where) ?? `${name}, ${site.state.code}`;
  return californiaCity(path, e, where, {
    hero: { image: { src: hero, alt }, title: text(e, 'h_hero', where), intro: text(e, 'intro', where), checks: site.trust.checks },
    trusted: { title: text(e, 'h_trusted', where), text: text(e, 'trusted', where), stats: site.trust.stats },
    projects: { text: site.projectsText },
    nearby: nearbyFrom(e, where),
    checklist: true,
  });
}

// Nevada copy gets the same fixes as every Reno page
const nevada = nevadaText;

function fromReno(path: PagePath, e: Entry, where: string, all: [PagePath, Entry][]): City {
  const site = getSite('reno');
  const t = (key: string) => nevada(text(e, key, where));
  const name = text(e, 'name', where);
  const county = text(e, 'county', where);
  const place = county === name ? name : countyPlace(county);
  const lat = num(e, 'lat', where);
  const lng = num(e, 'lng', where);
  const hero = text(e, 'hero', where);
  // the nearest other areas, by straight-line distance
  const far = (o: Entry) => Math.hypot(Number(o.lat) - lat, (Number(o.lng) - lng) * Math.cos((lat * Math.PI) / 180));
  const nearby = all.filter(([p]) => p !== path).sort((a, b) => far(a[1]) - far(b[1])).slice(0, 8).map(([p, o]) => ({ path: p, name: text(o, 'name', p) }));
  return {
    path,
    site: 'reno',
    name,
    county,
    place,
    cityPlace: place === name ? `${name}, ${site.state.name}` : `${name}, ${place}`,
    region: site.region ?? site.state.name,
    mapQuery: `${name}, ${place === name ? '' : place + ', '}${site.state.code}`,
    hero: {
      image: { src: hero, alt: TOWN_PHOTO.test(hero) ? `${optionalText(e, 'hero_place', where) ?? name}, ${site.state.name}` : 'ADU built by IMKAT Homes' },
      title: t('h_hero'),
      intro: t('intro'),
      checks: site.trust.checks,
    },
    trusted: { title: t('h_reasons'), text: t('reasons'), stats: site.trust.stats },
    options: { title: t('h_options'), lead: t('options_lead'), items: list(e, 'options', where, option).map((o) => ({ title: nevada(o.title), text: nevada(o.text) })) },
    estimate: { title: t('h_estimate'), text: t('estimate') },
    rules: { title: t('h_rules'), paragraphs: byLength(t('rules')), checklist: false },
    process: { title: t('h_process'), text: t('process') },
    projects: { text: t('projects_text') },
    reasons: { title: t('h_areas'), paragraphs: byLength(t('areas')) },
    nearby,
    cta: { title: t('h_cta'), text: t('cta') },
  };
}

// ---- texts that show the site-wide rating (main site)

function rated(city: City, site: SiteSettings): City {
  const r = (s: string, context = '') => withSiteRating(site, s, context);
  return {
    ...city,
    hero: { ...city.hero, title: r(city.hero.title), intro: r(city.hero.intro), checks: city.hero.checks.map((c) => r(c)) },
    trusted: { title: r(city.trusted.title), text: r(city.trusted.text), stats: city.trusted.stats.map((s) => ({ value: r(s.value, s.label), label: r(s.label) })) },
    rules: { ...city.rules, paragraphs: city.rules.paragraphs.map((p) => r(p)) },
    reasons: { ...city.reasons, paragraphs: city.reasons.paragraphs.map((p) => r(p)) },
    cta: { title: r(city.cta.title), text: r(city.cta.text) },
  };
}

let cache: Map<PagePath, City> | undefined;
function cities(): Map<PagePath, City> {
  if (cache) return cache;
  const reno = Object.entries(withMainPhone(renoData as Record<string, Entry>)).map(([p, e]) => [pagePath(p, 'content/extra/reno-cities.json'), e] as [PagePath, Entry]);
  const all: City[] = [
    ...mainEntries.map(([p, e, where]) => fromMain(p, e, where)),
    ...officeEntries.map(([p, e, where]) => fromOffice(p, e, where)),
    ...reno.map(([p, e]) => fromReno(p, e, `content/extra/reno-cities.json "${p}"`, reno)),
  ];
  cache = new Map();
  for (const city of all) {
    if (cache.has(city.path)) throw new Error(`City page ${city.path} is defined twice`);
    // a city page on an office site (lib/regions.mjs): the office's phone number and links in its text
    const local = officeLocalizer(regionCity(newCityPath(city.path) || '')?.office || '');
    const shown = rated(city, getSite(city.site));
    cache.set(city.path, local ? (localDeep(shown, local.localize) as City) : shown);
  }
  return cache;
}

/** The city page at this address, if there is one */
export const getCity = (path: string): City | undefined => cities().get(path as PagePath);

export const allCities = (): City[] => [...cities().values()];
