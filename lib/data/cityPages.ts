// The city pages and the two city lists as they are on https://imkatconstruction.com, as typed data
// (types/cityPage.ts), for components/templates/CityPageTemplate.tsx:
//   content/city-pages/layouts/<layout>.json  each live layout's sections, fields and the values most pages share
//   content/city-pages/pages/<id>.json        each page: address, layout, root classes, its own widget classes and values
//   content/city-pages/projects.json          the project cards, once each, named by address
// scripts/extract-city-pages.py writes them from the pages copied from live (content/wp/recaptured.json).
// Every field is checked here: a missing or malformed one stops the build with the file and field named.
import fs from 'node:fs';
import path from 'node:path';
import { ContentError, pagePath, record } from '@/lib/data/validate';
import { withoutTakenOff } from '@/lib/data/takenOff';
import type { CityPage, CityPageLayout } from '@/types/cityPage';
import { newCityPath, regionCity, withRegionLinksDeep } from '@/lib/regions.mjs';
import { officeLocalizer } from '@/lib/localSites';
import { withMainPhone } from '@/lib/text/phone';

const localDeep = (v: unknown, f: (s: string) => string): unknown =>
  typeof v === 'string' ? f(v) : Array.isArray(v) ? v.map((x) => localDeep(x, f)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, localDeep(x, f)])) : v;

const DIR = path.join(process.cwd(), 'content', 'city-pages');
const readJson = (...parts: string[]): unknown => withMainPhone(JSON.parse(fs.readFileSync(path.join(DIR, ...parts), 'utf8')));
const LAYOUTS: CityPageLayout[] = ['29170', '7699', '29183'];

type Entry = Record<string, unknown>;
interface LayoutFile {
  layout: CityPageLayout;
  sections: { name: string; id: string }[];
  fields: Record<string, Record<string, { kind: string; optional: boolean }>>;
  defaults: Record<string, Entry>;
}

const isText = (v: unknown) => typeof v === 'string';
const isObj = (v: unknown): v is Entry => !!v && typeof v === 'object' && !Array.isArray(v);
const has = (v: Entry, keys: string[], test: (x: unknown) => boolean = isText) => keys.every((k) => test(v[k]));
const isPhoto = (v: unknown) => isObj(v) && isText(v.src);
const list = (v: unknown, item: (x: unknown) => boolean) => Array.isArray(v) && v.every(item);

/** Whether a value has the shape of its widget kind (types/cityPageWidgets.ts) */
const SHAPE: Record<string, (v: unknown) => boolean> = {
  text: isText,
  html: isText,
  heading: (v) => isObj(v) && has(v, ['tag', 'html']),
  image: (v) => isObj(v) && (isPhoto(v.photo) || isText(v.svg)),
  button: (v) => isObj(v) && isText(v.label),
  iconList: (v) => isObj(v) && typeof v.inline === 'boolean' && list(v.items, (i) => isObj(i) && isText(i.html)),
  counter: (v) => isObj(v) && has(v, ['title', 'prefix', 'from', 'to', 'duration', 'delimiter', 'shown', 'suffix']),
  iconBox: (v) => isObj(v),
  icon: (v) => isObj(v) && isText(v.svg),
  reviews: isObj,
  models: (v) => isObj(v) && isText(v.count) && list(v.tabs, (t) => isObj(t) && has(t, ['bedroom', 'label'])),
  projectGrid: (v) => isObj(v) && list(v.cards, (c) => isObj(c) && isText(c.href) && isPhoto(c.photo)) && isObj(v.icons),
  cityProjects: (v) => isObj(v) && has(v, ['initial', 'title', 'description']) && list(v.cards, (c) => isObj(c) && isText(c.href) && isPhoto(c.photo)),
  accordion: (v) => isObj(v) && list(v.items, (i) => isObj(i) && has(i, ['item', 'question', 'container', 'widget', 'answer'])),
  calculator: (v) => isObj(v) && typeof v.size === 'number' && list(v.counties, isText) && list(v.presets, (p) => isObj(p) && isText(p.label)),
  cityDirectory: (v) => isObj(v) && list(v.cards, (c) => isObj(c) && has(c, ['city', 'title', 'href', 'label']) && isPhoto(c.photo)) && isText(v.script),
};

let layouts: Map<CityPageLayout, LayoutFile> | undefined;
function layoutFiles(): Map<CityPageLayout, LayoutFile> {
  return (layouts ??= new Map(LAYOUTS.map((l) => [l, readJson('layouts', `${l}.json`) as LayoutFile])));
}

/** A project card list names its cards by address (content/city-pages/projects.json) */
let projects: Record<string, Entry> | undefined;
function withCards(value: unknown, where: string): unknown {
  if (!isObj(value) || !Array.isArray(value.cards)) return value;
  projects ??= readJson('projects.json') as Record<string, Entry>;
  const all = projects;
  const cards = value.cards.map((ref: unknown, i: number) => {
    const r = record(ref, `${where}.cards[${i}]`);
    if (typeof r.project !== 'string') return r; // a card written out in full
    const card = all[r.project];
    if (!card) throw new ContentError(`${where}.cards[${i}]: no project "${r.project}" in content/city-pages/projects.json`);
    return r.hidden ? { ...card, hidden: true } : card;
  });
  return { ...value, cards };
}

function readPage(file: string): CityPage {
  const where = `content/city-pages/pages/${file}`;
  const raw = record(readJson('pages', file), where);
  const layout = layoutFiles().get(raw.layout as CityPageLayout);
  if (!layout) throw new ContentError(`${where}: unknown layout "${String(raw.layout)}"`);
  const own = record(raw.sections ?? {}, `${where}.sections`);
  const sections: Record<string, Entry> = {};
  for (const { name } of layout.sections) {
    const mine = record(own[name] ?? {}, `${where}.sections.${name}`);
    const out: Entry = {};
    for (const [field, { kind, optional }] of Object.entries(layout.fields[name] ?? {})) {
      const at = `${where}: ${name}.${field}`;
      // null: a widget most pages have and this one does not
      const value = field in mine ? mine[field] : layout.defaults[name]?.[field];
      if (value === null || value === undefined) {
        if (!optional) throw new ContentError(`${at} is missing`);
        continue;
      }
      const full = kind === 'cityProjects' ? withCards(value, at) : value;
      if (!SHAPE[kind]?.(full)) throw new ContentError(`${at} is not a ${kind} widget's content`);
      out[field] = full;
    }
    const unknown = Object.keys(mine).filter((f) => !(f in (layout.fields[name] ?? {})));
    if (unknown.length) throw new ContentError(`${where}: ${name} has fields the layout does not draw: ${unknown.join(', ')}`);
    sections[name] = out;
  }
  const classes = raw.classes === undefined ? undefined : record(raw.classes, `${where}.classes`);
  for (const [id, cls] of Object.entries(classes ?? {})) {
    if (typeof cls !== 'string' || !cls.startsWith(`elementor-element elementor-element-${id} `)) throw new ContentError(`${where}: classes.${id} must be the widget's whole class attribute`);
  }
  const root = record(raw.root, `${where}.root`);
  if ((root.type !== 'single-post' && root.type !== 'archive') || typeof root.post !== 'string') throw new ContentError(`${where}: root must have a type and post classes`);
  return {
    path: pagePath(raw.path, `${where}: path`),
    id: String(raw.id),
    layout: layout.layout,
    root: { type: root.type, post: root.post },
    copiedFrom: String(raw.copiedFrom),
    ...(classes ? { classes } : {}),
    sections,
  } as unknown as CityPage;
}

let pages: Map<string, CityPage> | undefined;
function allPages(): Map<string, CityPage> {
  if (pages) return pages;
  const map = new Map<string, CityPage>();
  for (const file of fs.readdirSync(path.join(DIR, 'pages')).filter((f) => f.endsWith('.json')).sort()) {
    const page = readPage(file);
    if (map.has(page.path)) throw new ContentError(`content/city-pages/pages/${file}: ${page.path} is defined twice`);
    // links to a city page lead to its office site's address (lib/regions.mjs)
    // and a city page on an office site shows the office's phone number and links in its text too
    const local = officeLocalizer(regionCity(newCityPath(page.path) || '')?.office || '');
    const sections = withRegionLinksDeep(withoutTakenOff(page.sections, page.path.startsWith('/reno/') ? 'reno' : 'main'));
    map.set(page.path, { ...page, sections: local ? localDeep(sections, local.localize) : sections } as CityPage);
  }
  return (pages = map);
}

/** The live city page or city list at this address, if it is one */
export const getCityPage = (p: string): CityPage | undefined => allPages().get(p);

/** The names of a layout's sections, in page order */
export const sectionsOf = (layout: CityPageLayout): string[] => layoutFiles().get(layout)!.sections.map((s) => s.name);
