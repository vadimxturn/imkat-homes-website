// Office franchises: content/franchises/<id>.json, one per franchise (docs/cms-franchise-plan.md, "File format").
// While CMS5 has not moved them, the four office files are still in content/local/: the CMS reads whichever exists and
// writes back to the file it read. A new franchise is always written into content/franchises/.
// Pure functions: file <-> CMS values, and the copy that makes a new franchise from an existing one.
import { same } from '../cityPages/convert';

export const FRANCHISE_DIR = 'content/franchises';
export const LEGACY_DIR = 'content/local';
export const franchiseFile = (id: string, dir = FRANCHISE_DIR) => `${dir}/${id}.json`;
/** Lower case letters, digits and "-", starting with a letter: the file name and the site's address */
export const FRANCHISE_ID = /^[a-z][a-z0-9-]{1,39}$/;
/** Franchises whose pages are their own copies, with no franchise file (settings in content/settings/sites.json) */
export const OWN_PAGES = ['reno'];

type Obj = Record<string, any>;
const json = (v: unknown) => JSON.stringify(v, null, 2) + '\n';

// ---------------------------------------------------------------- the franchise's own settings

export const ADDRESS_KEYS = ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode', 'addressCountry'] as const;
/** Settings an editor can change, with their names for messages */
export const SETTING_LABELS: Record<string, string> = {
  name: 'Name',
  phone: 'Phone',
  county: 'County',
  areaServed: 'Areas served',
  address: 'Address',
  directions: 'Directions link',
  hidden: 'Hidden',
};

/** Phone as written on the site: (916) 702-7802 */
export const PHONE = /^\(\d{3}\) \d{3}-\d{4}$/;
export const telOf = (phone: string) => phone.replace(/\D/g, '');

export function settingsFromFile(data: Obj) {
  return {
    name: (data.name ?? '') as string,
    phone: (data.phone ?? '') as string,
    county: (data.county ?? '') as string,
    areaServed: ((data.areaServed ?? []) as string[]).map((value) => ({ value })),
    // an office without an address: empty fields (the file keeps null)
    address: Object.fromEntries(ADDRESS_KEYS.map((k) => [k, data.address?.[k] ?? ''])),
    directions: (data.directions ?? '') as string,
    hidden: Boolean(data.hidden),
  };
}

/** The settings in file shape, for comparing and writing */
export function settingsToFile(edit: Obj): Obj {
  const address = edit.address && ADDRESS_KEYS.some((k) => k !== 'addressCountry' && (edit.address[k] ?? '').trim())
    ? Object.fromEntries(ADDRESS_KEYS.map((k) => [k, (edit.address[k] ?? '').trim()]).filter(([k, v]) => v || k !== 'addressCountry'))
    : null;
  return {
    name: (edit.name ?? '').trim(),
    phone: (edit.phone ?? '').trim(),
    county: (edit.county ?? '').trim(),
    areaServed: ((edit.areaServed ?? []) as { value?: string | null }[]).map((r) => (r.value ?? '').trim()).filter(Boolean),
    address,
    directions: (edit.directions ?? '').trim(),
    hidden: Boolean(edit.hidden),
  };
}

/** The file with new settings; only keys whose value changed are touched, so an unchanged file stays byte-identical */
export function fileWithSettings(source: string, values: Obj): { text: string; changed: boolean } {
  const data = JSON.parse(source) as Obj;
  const was = settingsToFile(settingsFromFile(data));
  let changed = false;
  for (const k of Object.keys(SETTING_LABELS)) {
    if (same(values[k], was[k])) continue;
    changed = true;
    if (k === 'hidden') {
      if (values.hidden) data.hidden = true;
      else delete data.hidden;
    } else if (k === 'directions' && !values.directions) delete data.directions;
    else data[k] = values[k];
    if (k === 'phone') data.tel = telOf(values.phone);
  }
  return changed ? { text: json(data), changed } : { text: source, changed };
}

export function settingsProblem(v: Obj): string | null {
  if (!v.name) return 'The name is empty.';
  if (!PHONE.test(v.phone ?? '')) return 'Write the phone as (916) 702-7802.';
  if (v.directions && !/^https:\/\//.test(v.directions)) return 'The directions link must start with https://.';
  return null;
}

// ---------------------------------------------------------------- pages

/** The parts of a page, in file order, and their names for messages */
export const PAGE_LABELS: Record<string, string> = {
  title: 'Search title',
  description: 'Search description',
  canonical: 'Canonical address',
  robots: 'Robots',
  text: 'Texts',
  faqHead: 'FAQ heading',
  faq: 'Questions',
  areasHead: 'Areas heading',
  offer: 'Offer',
  cities: 'Cities',
  regions: 'Regions',
  cityCards: 'City cards',
};
export const SEO_PARTS = ['title', 'description', 'canonical', 'robots'];
const HEADS: Record<string, string[]> = { faqHead: ['title', 'text'], areasHead: ['title', 'text'], offer: ['eyebrow', 'title', 'text', 'cta'] };
type Link = { name?: string | null; href?: string | null };
// a city without an address is shown as plain text
const link = (c: Link) => ((c.href ?? '').trim() ? { name: (c.name ?? '').trim(), href: (c.href ?? '').trim() } : { name: (c.name ?? '').trim() });

/** One page of a franchise file as CMS values */
export function pageFromFile(id: string, path: string, page: Obj) {
  return {
    key: `${id}:${path}`,
    franchise: id,
    path,
    mainPath: (page.mainPath ?? '') as string,
    parts: Object.keys(PAGE_LABELS).filter((k) => k in page).join(' '),
    title: page.title ?? '',
    description: page.description ?? '',
    canonical: page.canonical ?? '',
    robots: page.robots ?? '',
    lines: Object.entries((page.text ?? {}) as Record<string, string | string[]>).map(([from, to]) =>
      Array.isArray(to) ? { from, to: '', isList: true, list: to.map((value) => ({ value })) } : { from, to, isList: false, list: [] },
    ),
    ...Object.fromEntries(Object.entries(HEADS).map(([k, keys]) => [k, Object.fromEntries(keys.map((h) => [h, page[k]?.[h] ?? '']))])),
    faq: ((page.faq ?? []) as Obj[]).map((f) => ({ q: f.q ?? '', a: f.a ?? '' })),
    cities: ((page.cities ?? []) as Link[]).map(link),
    regions: ((page.regions ?? []) as Obj[]).map((r) => ({ title: r.title ?? '', cities: ((r.cities ?? []) as Link[]).map(link) })),
    cityCards: ((page.cityCards ?? []) as Obj[]).map((c) => ({ name: c.name ?? '', text: c.text ?? '' })),
  };
}

/** The parts of a page in file shape, built from CMS values; only the parts the page has (`parts`) */
export function pagePartsFromEdit(edit: Obj): Obj {
  const has = new Set(String(edit.parts ?? '').split(' ').filter(Boolean));
  const out: Obj = {};
  const t = (v: unknown) => (typeof v === 'string' ? v : '');
  for (const k of SEO_PARTS) if (has.has(k)) out[k] = t(edit[k]).trim();
  if (has.has('text')) {
    out.text = Object.fromEntries(((edit.lines ?? []) as Obj[]).map((r) => [r.from, r.isList ? ((r.list ?? []) as Obj[]).map((x) => t(x.value)) : t(r.to)]));
  }
  for (const [k, keys] of Object.entries(HEADS)) if (has.has(k)) out[k] = Object.fromEntries(keys.filter((h) => h in (edit[k] ?? {})).map((h) => [h, t(edit[k][h])]));
  if (has.has('faq')) out.faq = ((edit.faq ?? []) as Obj[]).map((f) => ({ q: t(f.q).trim(), a: t(f.a).trim() }));
  if (has.has('cities')) out.cities = ((edit.cities ?? []) as Link[]).map(link);
  if (has.has('regions')) out.regions = ((edit.regions ?? []) as Obj[]).map((r) => ({ title: t(r.title).trim(), cities: ((r.cities ?? []) as Link[]).map(link) }));
  if (has.has('cityCards')) out.cityCards = ((edit.cityCards ?? []) as Obj[]).map((c) => (t(c.text).trim() ? { name: t(c.name).trim(), text: t(c.text).trim() } : { name: t(c.name).trim() }));
  return out;
}

/** The page's parts as the file has them (head groups only with the keys the CMS shows) */
export function pagePartsOfFile(page: Obj): Obj {
  const out: Obj = {};
  for (const k of Object.keys(PAGE_LABELS)) {
    if (!(k in page)) continue;
    out[k] = HEADS[k] ? Object.fromEntries(HEADS[k].filter((h) => h in page[k]).map((h) => [h, page[k][h]])) : page[k];
  }
  return out;
}

/** The file with one page's parts replaced; key order and other keys stay */
export function fileWithPage(source: string, path: string, parts: Obj): { text: string; changed: boolean } {
  const data = JSON.parse(source) as Obj;
  const page = data.pages?.[path];
  if (!page) throw new Error(`${path} is no longer in the file`);
  let changed = false;
  for (const [k, v] of Object.entries(parts)) {
    const now = HEADS[k] ? { ...page[k], ...v } : v;
    if (same(now, page[k])) continue;
    page[k] = now;
    changed = true;
  }
  return changed ? { text: json(data), changed } : { text: source, changed };
}

export function fileWithoutPage(source: string, path: string): string {
  const data = JSON.parse(source) as Obj;
  delete data.pages[path];
  return json(data);
}

export function pageProblem(parts: Obj): string | null {
  if ('title' in parts && !parts.title) return 'The search title is empty.';
  if ('canonical' in parts && parts.canonical && !/^\/[\w\-/]*$/.test(parts.canonical)) return 'The canonical address must be a path such as /fresno/.';
  for (const c of [...(parts.cities ?? []), ...((parts.regions ?? []) as Obj[]).flatMap((r) => r.cities)]) {
    if (!c.name || (c.href && !/^\/[\w\-/]*$/.test(c.href))) return `A city needs a name, and its address (if any) must be like /cities/davis-adu-builder/ (${c.name || c.href || 'empty row'}).`;
  }
  return null;
}

// ---------------------------------------------------------------- a new franchise

export interface NewFranchise {
  id: string;
  name: string;
  phone: string;
  county: string;
  areaServed: string[];
  address: Obj | null;
  directions: string;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * A new franchise file from an existing one: every page of `source`, at /<id>/…, with the source's name, county,
 * phone and addresses replaced in every text. The texts still need reading: the replacement does not know grammar
 * or local facts.
 */
export function copyFranchise(source: Obj, n: NewFranchise): Obj {
  const from = source.site as string;
  const swaps: [RegExp, string][] = [
    [new RegExp(`/${escapeRe(from)}/`, 'g'), `/${n.id}/`],
    [new RegExp(escapeRe(source.phone), 'g'), n.phone],
    [new RegExp(`\\b${escapeRe(source.tel)}\\b`, 'g'), telOf(n.phone)],
    ...(source.county && n.county ? [[new RegExp(`\\b${escapeRe(source.county)}\\b`, 'g'), n.county] as [RegExp, string]] : []),
    [new RegExp(`\\b${escapeRe(source.name)}\\b`, 'g'), n.name],
  ];
  const swap = (v: any): any => {
    if (typeof v === 'string') return swaps.reduce((s, [re, to]) => s.replace(re, to), v);
    if (Array.isArray(v)) return v.map(swap);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swap(x)]));
    return v;
  };
  const pages: Obj = {};
  for (const [path, page] of Object.entries(source.pages as Obj)) {
    const copy = swap(page) as Obj;
    // the keys of "text" are main-site lines, never changed: only their values are the franchise's
    if (page.text) copy.text = Object.fromEntries(Object.entries(page.text as Obj).map(([k, v]) => [k, swap(v)]));
    pages[`/${n.id}${path.slice(from.length + 1)}`] = copy;
  }
  return {
    site: n.id,
    name: n.name,
    phone: n.phone,
    tel: telOf(n.phone),
    county: n.county,
    areaServed: n.areaServed,
    address: n.address,
    ...(n.directions ? { directions: n.directions } : {}),
    copiedFrom: from,
    pages,
  };
}

export const franchiseJson = json;
