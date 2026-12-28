// What a project and an event made in the CMS have in common (CMS11): the address, the search fields, the checks on
// their texts. The website reads such an entry from its file alone (lib/data/newEntries.ts): "created" marks it.
import type { ContentStore } from '../cityPages/store';
import { ownRedirectAt, REDIRECTS_FILE } from './redirects';
import { plain, textProblem } from './sitePages';

type Obj = Record<string, any>;
export type Kind = 'project' | 'event';
const FOLDER: Record<Kind, string> = { project: 'project', event: 'events' };

export const pathOf = (kind: Kind, site: string, slug: string) => `${site === 'reno' ? '/reno' : ''}/${FOLDER[kind]}/${slug}/`;

/** "L-Shaped ADU, 640 sq. ft." -> "l-shaped-adu-640-sq-ft" */
export const slugFrom = (title: unknown) =>
  String(title ?? '').normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').slice(0, 70).replace(/^-+|-+$/g, '');

export function slugProblem(slug: string): string | null {
  if (!slug) return 'Write a title first: the address is made from it.';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 80) return `“${slug}” cannot be an address. Use lower-case letters, digits and single “-”, such as oak-park-adu.`;
  if (slug === 'page') return '“page” is used by the website itself. Pick another address.';
  return null;
}

/** Why the address cannot be used on the website, or null */
export async function addressTaken(store: ContentStore, path: string, file: string): Promise<string | null> {
  const taken = `${path} is already a page of the website. Pick another address.`;
  if (await store.read(file)) return taken;
  for (const f of ['content/wp/pages.json', 'content/wp/pages-reno.json', 'content/extra/pages.json']) {
    const pages = await store.read(f);
    if (!pages) throw new Error(`Missing ${f}`);
    if (path in JSON.parse(pages.text)) return taken;
  }
  // an old address that leads to another page: the new page could never be opened
  const redirects = await store.read('redirects.mjs');
  if (redirects && [path, path.replace(/^\/reno/, '')].some((p) => redirects.text.includes(`both('${p}'`) || redirects.text.includes(`source: '${p}'`))) return `${path} is an old address that leads to another page. Pick another one.`;
  const own = ownRedirectAt((await store.read(REDIRECTS_FILE))?.text, path);
  if (own) return `${path} is an old address that leads to ${own} (see Redirects). Pick another one.`;
  return null;
}

/** "Take off the website" in an entry's file, there only while it is off (lib/takenOff.mjs reads it). `off` undefined: not said */
export function setOff(file: Obj, off: unknown): void {
  if (off) file.hidden = true;
  else if (off !== undefined) delete file.hidden;
}

/** A text for search results, cut after a whole word */
export function shorten(text: string, max = 155): string {
  const t = plain(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–-]+$/, '')}…`;
}

/** The search fields as in the CMS, and in the file */
export const searchFromFile = (e: Obj) => ({ created: (e.created as string) ?? '', searchTitle: (e.search?.title as string) ?? '', searchDescription: (e.search?.description as string) ?? '' });
export const searchToFile = (edit: Obj) => ({ title: String(edit.searchTitle ?? '').trim(), description: String(edit.searchDescription ?? '').trim() });

export function searchProblem(search: Obj, path: string): string | null {
  if (!search.title) return 'Search title: write what Google shows as the title.';
  if (search.title.length > 110) return 'Search title: shorten it, Google shows about 60 characters.';
  // the website does not use a shorter one
  if (search.description.length < 50) return 'Search description: write at least 50 characters about it.';
  if (search.description.length > 320) return 'Search description: shorten it, Google shows about 155 characters.';
  return textsProblem([['Search title', search.title, 'text'], ['Search description', search.description, 'text']], path);
}

export function textsProblem(texts: [label: string, value: string, kind: 'text' | 'rich'][], path: string): string | null {
  for (const [label, value, kind] of texts) {
    const why = value && textProblem(value, '', kind, path);
    if (why) return `${label} ${why}.`;
  }
  return null;
}

export const isPhotoUrl = (url: unknown) => typeof url === 'string' && /^https:\/\/[^\s"<>]+$/.test(url);

const ALLOWED = new Set(['p', 'br', 'b', 'strong', 'i', 'em', 'u', 'ul', 'ol', 'li', 'a', 'h3', 'h4', 'span']);
/** A text with tags: only simple ones (and `also`), each closed, or the rest of the page would be drawn wrong */
export function tagsProblem(html: string, also: string[] = []): string | null {
  const open: string[] = [];
  for (const [, close, name] of html.matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>/gi)) {
    const tag = name!.toLowerCase();
    if (!ALLOWED.has(tag) && !also.includes(tag)) return `cannot hold <${tag}>. Bold, links, lists and paragraphs are allowed`;
    if (tag === 'br' || tag === 'col' || tag === 'img' || tag === 'hr') continue;
    if (!close) open.push(tag);
    else if (open.pop() !== tag) return `has a </${tag}> that closes nothing`;
  }
  return open.length ? `has a <${open.pop()}> that is not closed` : null;
}

/** Text typed without tags becomes paragraphs; text with tags stays as it is */
export function paragraphs(text: string): string {
  const t = text.trim();
  if (!t || /<[a-z][^>]*>/i.test(t)) return t;
  const esc = (s: string) => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return t.split(/\n\s*\n/).map((p) => `<p>${esc(p.trim()).replace(/\s*\n\s*/g, '<br/>')}</p>`).join('');
}
