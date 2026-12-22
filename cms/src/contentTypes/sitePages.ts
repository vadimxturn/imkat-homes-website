// Website pages (CMS9): the 183 pages the site draws from content/live-pages/<family>/<page>.json (home, about,
// services, questions, contact, landing pages …; types/livePage.ts, lib/data/livePages.ts). A page's file holds its
// sections; a Reno or office page names the main page it is a copy of ("like") and holds only what it says otherwise.
//
// The editor sees a page as a list of sections with their texts, links and photos ("outline"), and `values`: one value
// per place, keyed by the place's address in the file. Publish writes changed values only: a page's own file, never the
// main page's. Everything else (ids, classes, icons, order) is not shown and stays byte for byte. Sections are not
// added, moved or removed (rule 0 of CLAUDE.md); questions can be, in the questions section.

type Obj = Record<string, any>;
export const LIVE_PAGES_DIR = 'content/live-pages';

export type FieldKind = 'text' | 'rich' | 'link' | 'photo' | 'questions';
export interface PageField {
  /** The place in the file: "/hero/title/html" */
  at: string;
  /** The same text drawn again (a phone copy of a heading): changed together */
  also?: string[];
  kind: FieldKind;
  label: string;
  /** Fields of one item of a list, shown together: "Item 2" */
  group?: string;
  /** What the website shows now */
  now: any;
  /** false: the text of the main page this page follows */
  own: boolean;
}
export interface PageSection { name: string; label: string; title: string; fields: PageField[] }
export interface PhotoValue { src: string; alt: string; width?: number; height?: number }
export interface QuestionValue { question: string; answerHtml: string }

const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const clone = <T,>(v: T): T => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
export const equal = (a: unknown, b: unknown): boolean => {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => equal(x, b[i]));
  if (isObj(a) && isObj(b)) {
    const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => a[k] !== undefined || b[k] !== undefined);
    return keys.every((k) => equal(a[k], b[k]));
  }
  return false;
};
/**
 * The page as file text. `before`: the file as it was. JavaScript puts keys that look like numbers ("3289684", an
 * Elementor id) first, so the blocks around the sections, which an edit never changes, are taken from there as they
 * stand: a publish changes the lines of the edited texts only.
 */
export function pageText(page: Obj, before: string): string {
  const blocks = (text: string) => new Map([...text.matchAll(/^ "(\w+)": [\s\S]*?(?=,?\n(?: "|\}))/gm)].map((m) => [m[1]!, m[0]]));
  const old = blocks(before);
  const was = JSON.parse(before) as Obj;
  let out = JSON.stringify(page, null, 1) + '\n';
  for (const [k, block] of blocks(out)) {
    const same = old.get(k);
    if (k !== 'sections' && same && equal(page[k], was[k])) out = out.replace(block, () => same);
  }
  return out;
}

/** `base` with a page's own changes: the same rules as merge() in lib/data/livePages.ts */
function merge(base: any, own: any): any {
  if (!isObj(own)) return clone(own);
  if ('$items' in own) return (base as any[]).map((item, i) => (String(i) in own.$items ? merge(item, own.$items[i]) : clone(item)));
  const out: Obj = isObj(base) ? { ...clone(base) } : {};
  for (const [k, v] of Object.entries(own)) {
    if (v === null) delete out[k];
    else out[k] = merge(out[k], v);
  }
  return out;
}

/** The whole page. `chain`: its file, then the page it follows, then the one that follows … */
export function wholePage(chain: Obj[]): Obj {
  const { like, ...own } = chain[0]!;
  return chain.length > 1 ? merge(wholePage(chain.slice(1)), own) : clone(own);
}

// ---- the outline: what an editor can change

/** Sections whose content is not text of this page */
const SKIP_SECTION = /^(script|.*calculator)(-?\d+)?$/i;
/** Parts of a section that are not texts, or are edited elsewhere */
const SKIP_KEY = /^(ids?|icons?|icon\w*|className|class\w*|tag|\w*Tag|kind|hidden|fields|settings|srcset|sizes|loading|decoding|widget|container|item|anchor|counties|topics|tabs|presets|script|code|schema|map|size|county|city|region|tone|animation|menu|nav)$/;
/** Text keys, without the number at the end (text2, title3) */
const LABELS: Record<string, string> = {
  title: 'Heading', html: 'Text', text: 'Text', eyebrow: 'Small line above the heading', label: 'Button or label', description: 'Text',
  question: 'Question', answer: 'Answer', answerHtml: 'Answer', value: 'Value', checks: 'Check mark', rows: 'Table cell', columns: 'Column heading',
  note: 'Note', badge: 'Badge', submit: 'Button text', days: 'Days', time: 'Hours', address: 'Address', addr: 'Address', visit: 'Text',
  serves: 'Areas served', caption: 'Caption', next: 'Text', strong: 'Highlighted text', titles: 'Word', to: 'Number', suffix: 'After the number', prefix: 'Before the number', name: 'Name',
  bodyHtml: 'Article text', more: 'Button text', less: 'Button text', empty: 'Text when nothing is found', button: 'Button text',
};
const LINK_KEYS = new Set(['href', 'url', 'contactHref', 'directions']);
const CODE = /<(script|style|iframe|form|input|svg|object|embed)\b/i;
const HEX_ID = /^[0-9a-f]{6,8}$/;
export const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, '’').replace(/\s+/g, ' ').trim();

export const sectionLabel = (name: string) => {
  const words = name.replace(/^client\//, '').replace(/-?(\d+)$/, ' $1').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
  const known: Record<string, string> = { faq: 'Questions and answers', 'live faq': 'Questions and answers', 'reviews wall': 'Reviews', 'live reviews': 'Reviews', 'svc hero': 'Top of the page', hero: 'Top of the page', 'svc cta': 'Closing banner' };
  return known[words] ?? words.charAt(0).toUpperCase() + words.slice(1);
};

const esc = (k: string) => k.replace(/~/g, '~0').replace(/\//g, '~1');
export const placeOf = (keys: (string | number)[]) => `/${keys.map((k) => esc(String(k))).join('/')}`;
export const keysOf = (at: string) => at.slice(1).split('/').map((k) => k.replace(/~1/g, '/').replace(/~0/g, '~'));

const isPhoto = (v: Obj) => typeof v.src === 'string' && !/google\.com\/maps|maps\.google|youtube/.test(v.src);
/** A card the site fills from a project, model, event or post */
const isCard = (v: Obj) => 'hover' in v || 'facts' in v || 'kind' in v || ('date' in v && 'href' in v);
const photoValue = (v: Obj): PhotoValue => ({ src: v.src, alt: typeof v.alt === 'string' ? v.alt : '', ...(typeof v.width === 'number' ? { width: v.width } : {}), ...(typeof v.height === 'number' ? { height: v.height } : {}) });
const isQuestions = (keys: (string | number)[], v: any[]) =>
  keys.length === 2 && /^faq(-\d+)?$/.test(String(keys[0])) && keys[1] === 'items' && v.length > 0 && v.every((i) => isObj(i) && Object.keys(i).sort().join() === 'answerHtml,question');

/** Whether the page's own file says something at (or around) this place */
function ownAt(own: Obj | undefined, keys: (string | number)[]): boolean {
  let v: any = own;
  for (const k of keys) {
    if (Array.isArray(v)) v = v[Number(k)];
    else if (isObj(v) && isObj(v.$items)) v = v.$items[String(k)];
    else if (isObj(v)) v = v[String(k)];
    else return v !== undefined;
    if (v === undefined) return false;
  }
  return true;
}

export function outlineOf(chain: Obj[]): PageSection[] {
  const page = wholePage(chain);
  const own = chain.length > 1 ? (chain[0]!.sections as Obj | undefined) : undefined;
  const mine = (keys: (string | number)[]) => chain.length === 1 || ownAt(own, keys);
  const out: PageSection[] = [];
  for (const name of page.order as string[]) {
    if (SKIP_SECTION.test(name.replace(/^client\//, ''))) continue;
    const fields: PageField[] = [];
    const walk = (v: any, keys: (string | number)[], parent: Obj | null, group?: string) => {
      const key = String([...keys].reverse().find((k) => typeof k === 'string')).replace(/\d+$/, '');
      if (Array.isArray(v)) {
        if (isQuestions(keys, v)) return void fields.push({ at: placeOf(keys), kind: 'questions', label: 'Questions', now: v, own: mine(keys) });
        v.forEach((x, i) => walk(x, [...keys, i], parent, isObj(x) ? `${group ? `${group}, ` : ''}${group ? 'part' : 'Item'} ${i + 1}` : group));
        return;
      }
      if (isObj(v)) {
        if (isPhoto(v)) return void fields.push({ at: placeOf(keys), kind: 'photo', label: 'Photo', group, now: photoValue(v), own: mine(keys) });
        if (isCard(v)) return;
        for (const [k, x] of Object.entries(v)) if (!SKIP_KEY.test(k)) walk(x, [...keys, k], v, group);
        return;
      }
      if (typeof v !== 'string' || !v.trim() || v.startsWith('@icon/') || v.startsWith('data:') || HEX_ID.test(v) || CODE.test(v)) return;
      if (LINK_KEYS.has(key)) {
        // popups and Elementor actions are not addresses
        if (!v.startsWith('#elementor-action')) fields.push({ at: placeOf(keys), kind: 'link', label: 'Link', group, now: v, own: mine(keys) });
        return;
      }
      if (!(key in LABELS)) return;
      const label = key === 'html' && /^h[1-6]$/.test(parent?.tag ?? '') ? 'Heading' : key === 'label' && parent && 'href' in parent ? 'Button text' : LABELS[key]!;
      fields.push({ at: placeOf(keys), kind: /<[a-z]/i.test(v) ? 'rich' : 'text', label, group, now: v, own: mine(keys) });
    };
    walk(page.sections[name], [name], null);
    if (fields.length) out.push({ name, label: sectionLabel(name), title: '', fields });
  }
  // a text the page draws twice (computer and phone): one field, in the section, and for the page's title anywhere
  const seen = new Map<string, PageField>();
  let title: string | undefined;
  for (const s of out) {
    s.fields = s.fields.filter((f) => {
      if (f.kind !== 'text' && f.kind !== 'rich') return true;
      const text = plain(f.now);
      title ??= f.label === 'Heading' ? text : undefined;
      if (text.length < 12) return true;
      const id = `${text === title ? '' : s.name}|${f.now}`;
      const first = seen.get(id);
      if (!first) return Boolean(seen.set(id, f));
      (first.also ??= []).push(f.at);
      return false;
    });
    const heading = s.fields.find((f) => f.label === 'Heading') ?? s.fields.find((f) => f.kind === 'text' || f.kind === 'rich');
    s.title = heading ? plain(heading.now).slice(0, 90) : '';
  }
  return out.filter((s) => s.fields.length);
}

export const fieldsOf = (outline: PageSection[]) => outline.flatMap((s) => s.fields.map((f) => ({ ...f, section: s.label })));
export const valuesOf = (outline: PageSection[]): Obj => Object.fromEntries(fieldsOf(outline).map((f) => [f.at, clone(f.now)]));

// ---- checks before a publish

const LINK = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/;
const count = (s: string, re: RegExp) => (s.match(re) ?? []).length;
const UNSAFE = [/<\/?(script|style|iframe|object|embed|form|input|svg|link|meta)\b/gi, /<[^>]*\son[a-z]+\s*=/gi, /javascript\s*:/gi];
const NEVADA = /(licen[sc]ed?[^.]{0,40}\bnevada\b|\bnevada\b[^.]{0,40}licen[sc])/i;

export function textProblem(v: unknown, before: string, kind: 'text' | 'rich', path: string): string | null {
  if (typeof v !== 'string' || !plain(v)) return 'is empty. The page would show a gap there';
  if (v.startsWith('@icon/') || v.startsWith('$')) return 'cannot start like that';
  if (kind === 'text' && /[<>]/.test(v) && !/[<>]/.test(before)) return 'cannot hold the signs < and >';
  if (UNSAFE.some((re) => count(v, re) > count(before, re))) return 'holds code. Only text, bold, links and lists are allowed';
  if (path.startsWith('/reno/') && NEVADA.test(plain(v)) && !NEVADA.test(plain(before))) return 'names a Nevada licence. IMKAT has none, so Reno pages must not say so';
  return null;
}

/** Why a changed value cannot go on the website, or null. `before`: what the site shows now */
export function valueProblem(field: PageField, v: any, path: string): string | null {
  const before = field.now;
  if (field.kind === 'text' || field.kind === 'rich') return textProblem(v, before, field.kind, path);
  if (field.kind === 'link') return typeof v === 'string' && LINK.test(v) && !/\s/.test(v) ? null : 'must be a page of this website like /contact-us/, or start with https://, tel: or mailto:';
  if (field.kind === 'photo') {
    if (!isObj(v) || typeof v.src !== 'string' || !/^(https:\/\/|\/wp\/)[^\s"<>]+$/.test(v.src)) return 'needs a photo address the website can show (https://…)';
    return typeof v.alt === 'string' && !/[<>"]/.test(v.alt) ? null : 'has a description with the signs < > or "';
  }
  if (!Array.isArray(v) || !v.length) return 'needs at least one question';
  const old = new Map((before as QuestionValue[]).map((q) => [q.question, q.answerHtml]));
  const times = (list: QuestionValue[], name: string) => list.filter((x) => x?.question?.trim() === name).length;
  for (const [i, q] of v.entries()) {
    if (!isObj(q)) return `: number ${i + 1} is not a question`;
    const problem = textProblem(q.question, '', 'text', path) ?? textProblem(q.answerHtml, old.get(q.question) ?? (before as QuestionValue[])[i]?.answerHtml ?? '', 'rich', path);
    if (problem) return `: number ${i + 1} ${problem}`;
    const name = q.question.trim();
    if (times(v, name) > Math.max(1, times(before as QuestionValue[], name))) return `: “${name}” is there twice`;
  }
  return null;
}

// ---- writing a value into the page's own file

/** The page's own part that holds `keys`, made where it is missing; for a page that follows another only the changes */
function setOwn(own: any, base: any, keys: string[], value: any): any {
  if (!keys.length) return value;
  const [k, ...rest] = keys as [string, ...string[]];
  if (Array.isArray(own)) {
    own[Number(k)] = setOwn(own[Number(k)], undefined, rest, value);
    return own;
  }
  if (Array.isArray(base) && !(isObj(own) && !('$items' in own))) {
    const items = isObj(own) ? own.$items : {};
    const next = setOwn(items[k], base[Number(k)], rest, value);
    if (next === undefined) delete items[k];
    else items[k] = next;
    return Object.keys(items).length ? { $items: items } : undefined;
  }
  const out: Obj = isObj(own) ? own : {};
  const next = setOwn(out[k], isObj(base) ? base[k] : undefined, rest, value);
  if (next === undefined) delete out[k];
  else out[k] = next;
  return Object.keys(out).length || base === undefined ? out : undefined;
}
const getAt = (v: any, keys: string[]): any => keys.reduce((x, k) => (x === undefined || x === null ? undefined : x[k]), v);

/** The main page's value counts only where the page can follow it: inside a list the page has as a whole it cannot */
function followed(own: Obj, base: Obj | undefined, keys: string[]): Obj | undefined {
  let v: any = own;
  for (const k of keys.slice(0, -1)) {
    v = isObj(v) && isObj(v.$items) ? v.$items[k] : v?.[k];
    if (Array.isArray(v)) return undefined;
  }
  return base;
}

function writeValue(own: Obj, main: Obj | undefined, at: string, value: any): void {
  const keys = ['sections', ...keysOf(at)];
  const base = followed(own, main, keys);
  const same = base !== undefined && equal(getAt(base, keys), value);
  const written = setOwn(own, main, keys, same ? undefined : value);
  if (written && !written.sections) written.sections = {};
}

/**
 * The page's file with the changed values. `chain` as in wholePage. A value equal to the main page's is taken out of
 * the file again, so the page follows the main page there. Returns the places that changed.
 */
export function pageWithValues(chain: Obj[], values: Obj): { page: Obj; changed: PageField[] } {
  const own = clone(chain[0]!);
  const base = chain.length > 1 ? wholePage(chain.slice(1)) : undefined;
  const changed: PageField[] = [];
  for (const f of fieldsOf(outlineOf(chain))) {
    const v = values[f.at];
    if (v === undefined || v === null || equal(v, f.now)) continue;
    changed.push(f);
    for (const at of [f.at, ...(f.also ?? [])]) {
      if (f.kind === 'photo') writePhoto(own, base, at, v as PhotoValue, f.now as PhotoValue);
      else if (f.kind === 'questions') writeQuestions(own, base, at, v as QuestionValue[]);
      else writeValue(own, base, at, v);
    }
    // the search data of the page has to list the new questions (lib/content.js)
    if (f.kind === 'questions') own.faqEdited = true;
  }
  return { page: own, changed };
}

function writePhoto(own: Obj, main: Obj | undefined, at: string, v: PhotoValue, now: PhotoValue) {
  if (v.alt !== now.alt) writeValue(own, main, `${at}/alt`, v.alt);
  if (v.src === now.src) return;
  writeValue(own, main, `${at}/src`, v.src);
  const keys = ['sections', ...keysOf(at)];
  const base = followed(own, main, [...keys, 'src']);
  // the old photo's smaller copies would still show on phones; null takes the main page's out
  for (const k of ['srcset', 'sizes', 'width', 'height'] as const) {
    const next = k === 'width' || k === 'height' ? v[k] : undefined;
    const inBase = getAt(base, [...keys, k]) !== undefined;
    if (next !== undefined) writeValue(own, main, `${at}/${k}`, next);
    else if (inBase) setOwn(own, main, [...keys, k], null);
    else setOwn(own, main, [...keys, k], undefined);
  }
}

function writeQuestions(own: Obj, base: Obj | undefined, at: string, list: QuestionValue[]) {
  const rows = list.map(({ question, answerHtml }) => ({ question: question.trim(), answerHtml }));
  const keys = ['sections', ...keysOf(at)];
  const main = base && (getAt(base, keys) as QuestionValue[] | undefined);
  // the list as a whole replaces what the file had; as many questions as the main page: only the differences
  let next: any = rows;
  if (main && main.length === rows.length) {
    const items: Obj = {};
    rows.forEach((r, i) => {
      const d = Object.fromEntries(Object.entries(r).filter(([k, v]) => v !== (main[i] as any)[k]));
      if (Object.keys(d).length) items[i] = d;
    });
    next = Object.keys(items).length ? { $items: items } : undefined;
  }
  setOwn(own, base, keys, next);
}

/**
 * A page that follows `before` names the questions it says otherwise by their number. When the main page's questions
 * are added, removed or moved, the page gets its own full list first, so its answers stay with their questions.
 * Returns the page to write, or null when nothing has to change.
 */
export function followerWithOwnLists(follower: Obj, before: Obj, after: Obj): Obj | null {
  const out = clone(follower);
  let touched = false;
  for (const name of Object.keys(out.sections ?? {})) {
    const own = out.sections[name]?.items;
    if (!isObj(own?.$items)) continue;
    const a = before.sections?.[name]?.items;
    const b = after.sections?.[name]?.items;
    if (!Array.isArray(a) || equal(a?.map((q: Obj) => q.question), b?.map((q: Obj) => q.question))) continue;
    out.sections[name].items = merge(a, own);
    touched = true;
  }
  return touched ? out : null;
}

// ---- names

const KINDS: Record<string, string> = {
  home: 'Main pages', 'imk-home': 'Main pages', about: 'Main pages', contact: 'Main pages', offices: 'Main pages', process: 'Main pages', questions: 'Main pages', career: 'Main pages', refer: 'Main pages', blog: 'Main pages',
  'adu-types': 'Services', 'service-steps': 'Services', finance: 'Services', investors: 'Services', retirement: 'Services', 'tiny-homes': 'Services', 'garage-cost': 'Services', customize: 'Services', interior: 'Services', plans: 'Services',
  catalogs: 'Lists', 'model-lists': 'Lists', 'city-lists': 'Lists', 'cities-by-region': 'Lists', 'events-list': 'Lists', 'open-event': 'Lists',
  landings: 'Ad pages', 'meta-landing': 'Ad pages', thanks: 'Thank-you pages', legal: 'Legal',
};
export const PAGE_KINDS = ['Main pages', 'Services', 'Lists', 'Ad pages', 'Thank-you pages', 'Legal'];

/** "/bay-area/adu-finance/": "ADU finance" */
export function pageNameOf(path: string, office: string): string {
  const slug = path.split('/').filter(Boolean).filter((p, i) => !(i === 0 && p === office)).join(' ');
  const words = (slug || 'home').replace(/[-_]+/g, ' ').replace(/с(?=alifornia)/g, 'c');
  return words.replace(/\b(adus?|lp|fb|faq|imk)\b/gi, (w) => (w.toLowerCase() === 'adus' ? 'ADUs' : w.toUpperCase())).replace(/^./, (c) => c.toUpperCase());
}

export interface FamilyFile { file: string; sha: string; text: string; page: Obj }
/** The files a page is made of: its own, then the page it follows … */
export function chainOf(family: FamilyFile[], path: string): FamilyFile[] {
  const out: FamilyFile[] = [];
  for (let at: string | undefined = path; at; at = out.at(-1)!.page.like) {
    const f = family.find((x) => x.page.path === at);
    if (!f || out.includes(f)) throw new Error(`${path}: no file for ${at}`);
    out.push(f);
  }
  return out;
}

/** The CMS entry of one page */
export function sitePageFromFamily(family: FamilyFile[], path: string, site: string): Obj {
  const files = chainOf(family, path);
  const outline = outlineOf(files.map((f) => f.page));
  const folder = files[0]!.file.split('/').at(-2)!;
  return {
    path,
    name: pageNameOf(path, site === 'main' ? '' : site),
    kind: KINDS[folder] ?? 'Main pages',
    file: files[0]!.file,
    follows: files[1]?.page.path ?? null,
    followFiles: files.slice(1).map((f) => f.file),
    followers: family.filter((f) => f.page.like === path).map((f) => ({ path: f.page.path, file: f.file })),
    outline,
    values: valuesOf(outline),
    fileSha: files[0]!.sha,
  };
}

/**
 * The values to publish. Every place is compared three ways: as loaded into the CMS, as the editor left it, as the
 * site has it now. Not touched here: the site's value stays. Touched here and on the site: a clash.
 */
export function mergePlaces(loaded: Obj, edit: Obj, site: Obj): { values: Obj; clash: string[]; gone: string[] } {
  const values: Obj = {};
  const clash: string[] = [];
  for (const [at, now] of Object.entries(site)) {
    const mine = edit[at];
    if (mine === undefined || mine === null || equal(mine, loaded[at])) values[at] = now;
    else if (loaded[at] === undefined || equal(now, loaded[at]) || equal(now, mine)) values[at] = mine;
    else clash.push(at);
  }
  const gone = Object.keys(edit).filter((at) => !(at in site) && !equal(edit[at], loaded[at]));
  return { values, clash, gone };
}
