// The header menu, phone menu and footer (CMS31): content/settings/menus.json (main site and office sites) and
// menus-reno.json. The format is explained in lib/html/menuFields.mjs, which puts the values into the pages.
// The screen (components/PageEditor.tsx) gets the file as sections with fields (`outline`) and edits `values`, one for
// each text or address, by its place: "/menu/about-us/about/phone/text". The items themselves are fixed.
import { valueProblem, type PageField, type PageSection } from './sitePages';

type Obj = Record<string, any>;
type Values = Record<string, string>;
export const MENU_FILES = { main: 'content/settings/menus.json', reno: 'content/settings/menus-reno.json' };

const LABELS: Record<string, string> = { text: 'Text', tag: 'Small tag', address: 'Link', eyebrow: 'Line above', description: 'Description', button: 'Button' };
const PLACES: Record<string, string> = { homeHeader: 'in the header of the home page and About Us', phone: 'in the phone menu' };
const SECTIONS: Record<string, string> = {
  topStrip: 'Strip above the menu', menu: 'Menu', buttons: 'Header buttons', footerInstagram: 'Footer, Instagram', footerMarquee: 'Footer, moving line',
  footerContact: 'Footer, contact', footerColumns: 'Footer column', footerBottom: 'Footer, last line',
};

/** Every value of an item with its place; the item's own list is not included */
function fieldsOf(item: Obj, at: string, group?: string): PageField[] {
  const own = (o: Obj, where: string, place?: string) =>
    Object.keys(LABELS).filter((k) => typeof o[k] === 'string').map((k): PageField => ({
      at: `${where}/${k}`, kind: k === 'address' ? 'link' : 'text', label: `${LABELS[k]}${place ? ` ${place}` : ''}`, now: o[k], own: true, ...(group && { group }),
    }));
  return [...own(item, at), ...Object.entries(PLACES).flatMap(([p, place]) => (item[p] ? own(item[p], `${at}/${p}`, place) : []))];
}
/** The item's name, with what is known about it but cannot be changed */
function nameOf(item: Obj): string {
  const notes = [
    item.only && `only in the ${item.only} menu`,
    item.opensPopup && 'opens a pop-up, so it has no link',
    item.phone?.place && `number ${item.phone.place} in the phone menu`,
  ].filter(Boolean);
  const name = item.text ?? `${item.id[0].toUpperCase()}${item.id.slice(1)} icon`;
  return notes.length ? `${name} (${notes.join('; ')})` : name;
}

/** The file as the screen shows it: one section for each menu item and footer column, one for each other list */
export function menuOutline(text: string): PageSection[] {
  const out: PageSection[] = [];
  for (const [section, items] of Object.entries(JSON.parse(text) as Record<string, Obj[]>)) {
    const label = SECTIONS[section] ?? section;
    if (section !== 'menu' && section !== 'footerColumns') {
      out.push({ name: section, label, title: '', fields: items.flatMap((i) => fieldsOf(i, `/${section}/${i.id}`, nameOf(i))) });
      continue;
    }
    for (const i of items) {
      const at = `/${section}/${i.id}`;
      const inside = (i.items ?? []).flatMap((x: Obj) => fieldsOf(x, `${at}/items/${x.id}`, nameOf(x)));
      out.push({ name: at, label, title: nameOf(i), fields: [...fieldsOf(i, at), ...inside] });
    }
  }
  return out;
}
const allFields = (text: string) => menuOutline(text).flatMap((s) => s.fields.map((f) => ({ ...f, where: `${s.label}${s.title ? `: ${s.title}` : ''}, ${f.group ? `${f.group}, ` : ''}${f.label}` })));
export const menuValues = (text: string): Values => Object.fromEntries(allFields(text).map((f) => [f.at, f.now]));

/** The values as they go into the file: a changed text on one line, a changed page address with its "/" */
export function tidyMenu(text: string, values: Obj): Obj {
  const was = menuValues(text);
  return Object.fromEntries(Object.entries(values).map(([at, v]) => {
    if (v === was[at] || typeof v !== 'string') return [at, v];
    const t = v.trim();
    return [at, at.endsWith('/address') ? (/^\/(?:[^?#]*[^/?#.])$/.test(t) && !/\.\w+$/.test(t) ? `${t}/` : t) : t.replace(/\s+/g, ' ')];
  }));
}

/** Why the values cannot go on the website, or null. `pageProblem`: why an address of the website is no page, or null */
export async function menuProblem(text: string, values: Obj, pageProblem: (address: string) => Promise<string | null>): Promise<string | null> {
  const fields = allFields(text);
  const extra = Object.keys(values).find((at) => !fields.some((f) => f.at === at));
  if (extra) return `“${extra}” is not a text or link of this menu. Items cannot be added, moved or removed.`;
  for (const f of fields) {
    const v = values[f.at];
    if (v === undefined || v === f.now) continue;
    // checked as a Reno text on both sites: IMKAT has no Nevada licence
    const why = valueProblem(f, v, '/reno/') ?? (f.kind === 'link' ? await addressProblem(v, pageProblem) : textProblem(v));
    if (why) return `${f.where} ${why}.`;
  }
  return null;
}
async function addressProblem(v: string, pageProblem: (address: string) => Promise<string | null>): Promise<string | null> {
  if (v.startsWith('/')) {
    const why = await pageProblem(v);
    return why && `cannot be used: ${why}`;
  }
  // as lib/html/menuFields.mjs, or the website would not build
  return /^https:\/\/[^\s/"'<>\\`]+\.[^\s"'<>\\`]+$/.test(v) ? null : 'must be a page of this website like /contact-us/, or an address that starts with https://';
}
/** What the website refuses in these texts (badText in lib/html/menuFields.mjs), and the short "NV" */
function textProblem(v: string): string | null {
  if (/[<>]|&#?\w+;|\{\{|\[\/?[a-z][\w-]*[^\]]*\]|[\u0000-\u001f\u007f]/i.test(v)) return 'holds code. Only plain text is possible';
  if (/\blicen[sc]\w*\b.*\bNV\b|\bNV\b.*\blicen[sc]/i.test(v)) return 'names a Nevada licence. IMKAT has none, so the website must not say so';
  return null;
}

/** The file with the values in it; an unchanged value stays as it is */
export function menuText(text: string, values: Obj): string {
  const data = JSON.parse(text) as Record<string, Obj[]>;
  const put = (item: Obj, at: string) => {
    for (const [o, where] of [[item, at], ...Object.keys(PLACES).map((p) => [item[p], `${at}/${p}`])] as [Obj | undefined, string][])
      for (const k of o ? Object.keys(LABELS) : []) if (typeof o![k] === 'string' && typeof values[`${where}/${k}`] === 'string') o![k] = values[`${where}/${k}`];
    for (const x of item.items ?? []) put(x, `${at}/items/${x.id}`);
  };
  for (const [section, items] of Object.entries(data)) for (const i of items) put(i, `/${section}/${i.id}`);
  return `${JSON.stringify(data, null, 2)}\n`;
}
