// A city page file (../content/city-pages/pages/<id>.json) and the CMS fields that edit it.
//
// The file holds only what differs from its layout's defaults (content/city-pages/layouts/<layout>.json);
// the CMS shows every widget's effective value. Writing back keeps the file in the same form:
//   - a widget the editor did not change is written exactly as it was (or stays out, when it came from the defaults)
//   - a changed widget keeps every part the CMS does not show (icons, photo sizes, Elementor ids) and the key order
// So importing all pages and writing them back without edits gives the same bytes (scripts/roundtrip.ts).
import schema from './schema.json' with { type: 'json' };

export type Kind =
  | 'text' | 'html' | 'heading' | 'image' | 'button' | 'iconList' | 'counter' | 'iconBox' | 'icon' | 'reviews'
  | 'models' | 'projectGrid' | 'cityProjects' | 'accordion' | 'calculator' | 'cityDirectory';
export type Layout = keyof typeof schema;
export interface FieldDef { name: string; kind: Kind; optional: boolean }
export interface SectionDef { name: string; fields: FieldDef[] }

export const LAYOUTS = Object.keys(schema) as Layout[];
export const sectionsOf = (layout: Layout) => (schema as unknown as Record<Layout, SectionDef[]>)[layout];
export const LAYOUT_LABEL: Record<string, string> = { '29170': 'City page (newer layout)', '7699': 'City page (older layout)', '29183': 'City list' };

/** The group of a layout's widgets in a CMS document */
export const layoutKey = (layout: string) => `l${layout}`;

type Obj = Record<string, any>;
export interface PageFile extends Obj {
  path: string;
  id: string;
  layout: Layout;
  sections?: Record<string, Obj>;
}
export interface LayoutFile extends Obj {
  layout: Layout;
  defaults: Record<string, Obj>;
}

export const COUNTER_KEYS = ['title', 'prefix', 'from', 'to', 'duration', 'delimiter', 'shown', 'suffix'] as const;
const isObj = (v: unknown): v is Obj => !!v && typeof v === 'object' && !Array.isArray(v);

/** What the CMS shows of a widget */
export function toEdit(kind: Kind, v: any): any {
  switch (kind) {
    case 'text':
    case 'html':
      return v;
    case 'heading':
      return { tag: v.tag, html: v.html };
    case 'button':
      return { label: v.label, href: v.href ?? '' };
    case 'image':
      return v.photo ? { src: v.photo.src, alt: v.photo.alt ?? '' } : {};
    case 'iconList':
      return { items: v.items.map((i: Obj) => ({ html: i.html })) };
    case 'counter':
      return Object.fromEntries(COUNTER_KEYS.map((k) => [k, v[k]]));
    case 'iconBox':
      return { title: v.title ?? '', description: v.description ?? '' };
    case 'accordion':
      return { items: v.items.map((i: Obj) => ({ question: i.question, answer: i.answer, open: i.open, item: i.item, container: i.container, widget: i.widget })) };
    default:
      return v; // the rest is edited as JSON
  }
}

const str = (v: unknown) => (typeof v === 'string' ? v : '');
const hex7 = () => Math.floor(Math.random() * 0xfffffff).toString(16).padStart(7, '0');
const plain = (html: string) => html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();
/** JSON as WordPress (PHP json_encode) writes it: "\/" and \uXXXX for anything not ASCII */
const phpJson = (v: unknown) =>
  JSON.stringify(v).replace(/\//g, '\\/').replace(/[\u007f-￿]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));

/** A widget's new value from what the editor left in the CMS, keeping what the CMS does not show */
export function fromEdit(kind: Kind, e: any, v: any): any {
  e ??= {};
  switch (kind) {
    case 'text':
    case 'html':
      return str(e);
    case 'heading':
      return { ...v, tag: e.tag || v.tag, html: str(e.html) };
    case 'button': {
      const r = { ...v, label: str(e.label) };
      if (str(e.href)) r.href = e.href;
      else delete r.href;
      return r;
    }
    case 'image': {
      if (!v.photo) return v; // a drawing, not editable here
      const photo = { ...v.photo };
      if (str(e.src) && e.src !== v.photo.src) {
        photo.src = e.src;
        delete photo.srcset; // the other sizes were of the old photo
        delete photo.sizes;
      }
      if (str(e.alt)) photo.alt = e.alt;
      else delete photo.alt;
      return { ...v, photo };
    }
    case 'iconList': {
      const first = v.items[0];
      const items = (e.items ?? []).map((row: Obj, i: number) => {
        const base = v.items[i] ?? (first?.icon !== undefined ? { html: '', icon: first.icon } : { html: '' });
        return { ...base, html: str(row.html) };
      });
      return { ...v, items };
    }
    case 'counter':
      return { ...v, ...Object.fromEntries(COUNTER_KEYS.map((k) => [k, str(e[k])])) };
    case 'iconBox': {
      const r = { ...v };
      for (const k of ['title', 'description']) {
        if (str(e[k])) r[k] = e[k];
        else delete r[k];
      }
      return r;
    }
    case 'accordion': {
      let next = Math.max(0, ...v.items.map((i: Obj) => Number(i.item) || 0)) + 1;
      const items = (e.items ?? []).map((row: Obj) => {
        const was = v.items.find((i: Obj) => row.item && i.item === row.item);
        const base = was ?? { answer: '', container: hex7(), item: String(next++), open: false, question: '', widget: hex7() };
        return { ...base, question: str(row.question), answer: str(row.answer), open: Boolean(row.open) };
      });
      const r = { ...v, items };
      // the FAQ search data follows the questions, written as WordPress writes it
      if (typeof v.schema === 'string') {
        r.schema = phpJson({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((i: Obj) => ({ '@type': 'Question', name: plain(i.question), acceptedAnswer: { '@type': 'Answer', text: plain(i.answer) } })),
        });
      }
      return r;
    }
    default:
      return e;
  }
}

/** Compare two values the way the database may hand them back: no row ids, empty is absent, key order ignored */
function norm(v: any): any {
  if (v === null || v === undefined || v === '') return undefined;
  if (Array.isArray(v)) return v.map(norm);
  if (isObj(v)) {
    const out: Obj = {};
    for (const k of Object.keys(v).sort()) {
      if (k === 'id') continue;
      const n = norm(v[k]);
      if (n !== undefined) out[k] = n;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return v;
}
export const same = (a: unknown, b: unknown) => JSON.stringify(norm(a)) === JSON.stringify(norm(b));
const exact = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** The keys of `v` in the order `like` has them (the database does not keep key order), new keys last */
function reorderLike(v: any, like: any): any {
  if (Array.isArray(v)) return v.map((x, i) => reorderLike(x, Array.isArray(like) ? (like[i] ?? like[0]) : undefined));
  if (!isObj(v)) return v;
  const keys = isObj(like) ? [...Object.keys(like).filter((k) => k in v), ...Object.keys(v).filter((k) => !(k in like))] : Object.keys(v);
  return Object.fromEntries(keys.map((k) => [k, reorderLike(v[k], isObj(like) ? like[k] : undefined)]));
}

/** The CMS fields of a page: every widget's effective value, as the CMS shows it */
export function pageToEdit(page: PageFile, layout: LayoutFile): Record<string, Obj> {
  const out: Record<string, Obj> = {};
  for (const section of sectionsOf(page.layout)) {
    const own = page.sections?.[section.name] ?? {};
    const sec: Obj = {};
    for (const f of section.fields) {
      const v = f.name in own ? own[f.name] : layout.defaults[section.name]?.[f.name];
      if (v === null || v === undefined) continue; // a widget this page does not have
      sec[f.name] = toEdit(f.kind, v);
    }
    out[section.name] = sec;
  }
  return out;
}

/** Puts `key` into `obj` at its place in `order` (a new key), or where it was */
function withKey(obj: Obj, key: string, value: unknown, order: string[]): Obj {
  if (key in obj) return { ...obj, [key]: value };
  const keys = [...Object.keys(obj), key].sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return (ia < 0 ? 1e9 : ia) - (ib < 0 ? 1e9 : ib);
  });
  return Object.fromEntries(keys.map((k) => [k, k === key ? value : obj[k]]));
}

/** The page file after the editor's changes (`edit`: the CMS fields of the page's layout) */
export function editToPage(page: PageFile, layout: LayoutFile, edit: Record<string, Obj> | undefined): { page: PageFile; changed: string[] } {
  const changed: string[] = [];
  let sections: Record<string, Obj> = page.sections ?? {};
  const sectionOrder = sectionsOf(page.layout).map((s) => s.name);
  for (const section of sectionsOf(page.layout)) {
    const own = sections[section.name] ?? {};
    const def = layout.defaults[section.name] ?? {};
    let mine: Obj = own;
    for (const f of section.fields) {
      const has = f.name in own;
      const v = has ? own[f.name] : def[f.name];
      if (v === null || v === undefined) continue;
      const e = edit?.[section.name]?.[f.name];
      if (same(e, toEdit(f.kind, v))) continue;
      const nv = reorderLike(fromEdit(f.kind, e, v), v);
      if (exact(nv, v)) continue;
      changed.push(`${section.name}.${f.name}`);
      // a widget the file did not hold came from the defaults: now it is the page's own
      mine = withKey(mine, f.name, nv, section.fields.map((x) => x.name));
    }
    if (mine !== own) sections = withKey(sections, section.name, mine, sectionOrder);
  }
  return { page: changed.length ? { ...page, sections } : page, changed };
}

/** The CMS fields of a layout's shared defaults */
export function layoutToEdit(layoutId: (typeof LAYOUTS)[number], layout: LayoutFile): Record<string, Obj> {
  const out: Record<string, Obj> = {};
  for (const section of sectionsOf(layoutId)) {
    const def = layout.defaults[section.name] ?? {};
    const sec: Obj = {};
    for (const f of section.fields) {
      const v = def[f.name];
      if (v === null || v === undefined) continue;
      sec[f.name] = toEdit(f.kind, v);
    }
    out[section.name] = sec;
  }
  return out;
}

/** The layout file after the editor's changes */
export function editToLayout(layoutId: (typeof LAYOUTS)[number], layout: LayoutFile, edit: Record<string, Obj> | undefined): { layout: LayoutFile; changed: string[] } {
  const changed: string[] = [];
  const defaults: Record<string, Obj> = { ...layout.defaults };
  for (const section of sectionsOf(layoutId)) {
    const def = defaults[section.name] ?? {};
    let nextSec: Obj = def;
    for (const f of section.fields) {
      const v = def[f.name];
      if (v === null || v === undefined) continue;
      const e = edit?.[section.name]?.[f.name];
      if (same(e, toEdit(f.kind, v))) continue;
      const nv = reorderLike(fromEdit(f.kind, e, v), v);
      if (exact(nv, v)) continue;
      changed.push(`${layoutId}.${section.name}.${f.name}`);
      nextSec = { ...nextSec, [f.name]: nv };
    }
    if (nextSec !== def) defaults[section.name] = nextSec;
  }
  return { layout: changed.length ? { ...layout, defaults } : layout, changed };
}

/** A page file as scripts/extract-city-pages.py writes it (Python json.dumps, indent=1, ensure_ascii=False) */
export const stringify = (v: unknown) => JSON.stringify(v, null, 1) + '\n';

/** The name the CMS lists a page by */
export function pageName(page: PageFile, layout: LayoutFile): string {
  const hero = { ...(layout.defaults.hero ?? {}), ...(page.sections?.hero ?? {}) };
  const h = hero.title ?? hero.heading1;
  const name = isObj(h) && typeof h.html === 'string' ? plain(h.html) : '';
  return name || page.path;
}
