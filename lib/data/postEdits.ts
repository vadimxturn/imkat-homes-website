// The blog post values edited in the CMS (content/blog-posts/<site>/<slug>.json), and the posts made in the CMS: a file
// there without "file". The posts themselves are drawn from them in lib/data/posts.ts; this puts the values into the cards
// of a post on other pages, into the blog lists and into the page's search data, where they are others than the ones
// copied from live ("was" in content/page-copies/posts/).
import fs from 'node:fs';
import path from 'node:path';
import { cardsIn, postChanges, writePostCard, writePostCards, type PostFields } from '@/lib/html/postFields.mjs';
import { pageCopies } from '@/lib/data/pageCopies';
import { withoutOffCards } from '@/lib/takenOff.mjs';
import type { PageRecord, PagePath, SiteId } from '@/types/content';
import type { PostCopy } from '@/types/pageCopy';
import { withMainPhone } from '@/lib/text/phone';

export interface PostFile extends PostFields {
  path: PagePath;
  /** The page the values were copied from, removed since; none for a post made in the CMS */
  file?: string;
  /** A post made in the CMS: its search title and description, whether search engines may show it */
  searchTitle?: string;
  description?: string;
  approved?: boolean;
  /** Taken off the website (lib/takenOff.mjs) */
  hidden?: boolean;
}
export interface PostEdit { now: PostFile; changed: string[] }

const DIR = path.join(process.cwd(), 'content', 'blog-posts');
const ORIGIN = 'https://imkatconstruction.com';

function load(site: SiteId): PostFile[] {
  return fs.readdirSync(path.join(DIR, site)).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const where = `content/blog-posts/${site}/${f}`;
    const p = withMainPhone(JSON.parse(fs.readFileSync(path.join(DIR, site, f), 'utf8'))) as PostFile;
    if (p.path !== `${site === 'reno' ? '/reno' : ''}/${f.slice(0, -5)}/`) throw new Error(`${where}: "path" is not the address the file is named after`);
    if (!p.title || !p.category || !p.photo?.url || !p.parts?.length) throw new Error(`${where}: title, category, photo and parts are needed`);
    if (Number.isNaN(Date.parse(p.date))) throw new Error(`${where}: "${p.date}" is not a date like "December 18, 2026"`);
    if (!p.file && !p.searchTitle) throw new Error(`${where}: a new post needs a searchTitle`);
    return p;
  });
}

/** A post's values as they were copied from live, which its cards on other pages show */
function wasOf(p: PagePath): PostCopy['was'] {
  const copy = pageCopies('posts', p.startsWith('/reno/') ? 'reno' : 'main').get(p);
  if (!copy) throw new Error(`${p}: no file in content/page-copies/posts/ (scripts/extract-copies.mjs)`);
  return copy.was;
}

interface Loaded { copied: Record<SiteId, Map<string, PostFile>>; edits: Map<string, PostEdit>; added: Record<SiteId, PostFile[]>; dates: Map<string, number> }
let loaded: Loaded | undefined;
function all(): Loaded {
  if (loaded) return loaded;
  const files = { main: load('main'), reno: load('reno') };
  const edits = new Map<string, PostEdit>();
  for (const now of [...files.main, ...files.reno]) {
    if (!now.file) continue;
    const was = wasOf(now.path);
    // the badge of a featured post hides its category, so that one cannot be compared: it counts as edited where a card
    // shows another (writePostCard writes the same text again otherwise)
    const changed = [...postChanges(was, now), ...(was.category ? [] : ['category'])];
    if (changed.length) edits.set(now.path, { now, changed });
  }
  const added = (site: SiteId) => files[site].filter((p) => !p.file && !p.hidden);
  const copied = (site: SiteId) => new Map(files[site].filter((p) => p.file).map((p) => [p.path as string, p]));
  loaded = { copied: { main: copied('main'), reno: copied('reno') }, edits, added: { main: added('main'), reno: added('reno') }, dates: new Map([...files.main, ...files.reno].map((p) => [p.path, Date.parse(p.date)])) };
  return loaded;
}

/** The changed values of a stored post, if any */
export const postEdit = (p: string): PostEdit | undefined => all().edits.get(p);
/** The posts copied from live, by address */
export const copiedPosts = (site: SiteId): Map<string, PostFile> => all().copied[site];
/** The posts made in the CMS */
export const addedPosts = (site: SiteId): PostFile[] => all().added[site];

/** The changed values as a card shows them */
function cardValues(p: string): Parameters<typeof writePostCard>[1] | null {
  const e = postEdit(p);
  if (!e) return null;
  const pick = <T,>(k: string, v: T) => (e.changed.includes(k) ? v : undefined);
  return { title: pick('title', e.now.title), category: pick('category', e.now.category), date: pick('date', e.now.date), photo: pick('photo', e.now.photo), sameFile: wasOf(e.now.path).photo.url === e.now.photo.url };
}

/** Post cards with the same values as the posts */
export const withPostCards = (html: string): string => (html.includes('class="post-body-wrapper"') && all().edits.size ? writePostCards(html, cardValues) : html);

/** A slide of the blog page's featured posts */
export function withPostSlide<T extends { photo: string; date: string; title: string; href: string }>(slide: T): T {
  const e = postEdit(slide.href);
  if (!e) return slide;
  const out = { ...slide };
  if (e.changed.includes('title')) out.title = e.now.title;
  if (e.changed.includes('date')) out.date = e.now.date;
  if (e.changed.includes('photo')) out.photo = e.now.photo.url;
  return out;
}

const slugOf = (category: string) => category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** The names a post can have, by their name in the filter (content/settings/blog-categories.json, the CMS screen "Blog categories") */
let categories: Map<string, string> | undefined;
export const blogCategories = (): Map<string, string> =>
  (categories ??= new Map((JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'settings', 'blog-categories.json'), 'utf8')) as string[]).map((name) => [slugOf(name), name])));

/** The lists of the blog page (public/wp/blog.json: "all" and one per category), with the edited values and the new
 *  posts, newest first, without the posts taken off */
export function withBlogPosts(stored: Record<string, string>, site: SiteId): Record<string, string> {
  const lists = Object.fromEntries(Object.entries(stored).map(([key, html]) => [key, withoutOffCards(html)]));
  const { added, edits, dates } = all();
  const before = cardsIn(lists.all ?? '');
  const mine = before.filter((c) => edits.has(c.path));
  if (!before.length || (!added[site].length && !mine.some((c) => writePostCard(c.card, cardValues(c.path)!) !== c.card))) return lists;
  const dateOf = (c: { path: string; card: string }) => dates.get(c.path) ?? Date.parse(c.card.match(/<p>\s*([A-Z][a-z]+ \d{1,2}, \d{4})/)?.[1] ?? '');
  const moved = (p: string) => edits.get(p)?.changed.includes('date');
  const cards = before.filter((c) => !moved(c.path)).map((c) => ({ ...c, card: withPostCards(c.card) }));
  const place = (c: { path: string; card: string }) => {
    const at = cards.findIndex((x) => dateOf(x) <= dateOf(c));
    cards.splice(at < 0 ? cards.length : at, 0, c);
  };
  for (const c of before.filter((x) => moved(x.path))) place({ ...c, card: withPostCards(c.card) });
  for (const p of added[site]) {
    const card = before[0]!.card.replace(/(<a href=")[^"]*"/, (_, a: string) => `${a}${ORIGIN}${p.path}"`);
    place({ path: p.path, card: writePostCard(card, { title: p.title, category: p.category, date: p.date, photo: p.photo }) });
  }
  const out: Record<string, string> = {};
  const cardsOf = (key: string) => cards.filter((c) => slugOf((c.card.match(/<span class="post-category">([^<]*)</)?.[1] ?? '').replace(/&amp;/g, '&')) === key).map((c) => c.card).join('\n');
  for (const [key, html] of Object.entries(lists)) {
    if (key === 'all') out.all = cards.map((c) => c.card).join('\n');
    else if (key === 'featured') out.featured = withPostCards(html);
    else out[key] = cardsOf(key);
  }
  // a category added in the CMS, once a post of this site has it
  for (const key of blogCategories().keys()) if (!(key in out) && cardsOf(key)) out[key] = cardsOf(key);
  return out;
}

/** The page record of a stored post, with a changed photo and date in what it tells search engines */
export function withPostRecord(p: string, page: PageRecord): PageRecord {
  const e = postEdit(p);
  if (!e) return page;
  const was = wasOf(e.now.path);
  let { ogImage, schema } = page;
  if (was.photo.url !== e.now.photo.url) {
    if (ogImage === was.photo.url) ogImage = e.now.photo.url;
    schema = schema.map((s) => s.replaceAll(was.photo.url, e.now.photo.url));
  }
  if (e.changed.includes('date')) {
    const day = isoDay(e.now.date);
    schema = schema.map((s) => s.replace(/("datePublished":")\d{4}-\d{2}-\d{2}/g, `$1${day}`));
  }
  return { ...page, ogImage, schema };
}

/** "December 18, 2026": "2026-12-18" */
export function isoDay(date: string): string {
  const d = new Date(`${date} 12:00 UTC`);
  if (Number.isNaN(d.getTime())) throw new Error(`"${date}" is not a date like "December 18, 2026"`);
  return d.toISOString().slice(0, 10);
}
