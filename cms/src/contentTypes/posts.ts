// Blog posts. Three kinds, one form (collections/Posts.ts):
//   wordpress  a post copied from the live site: content/blog-posts/<main|reno>/<slug>.json (scripts/extract-copies.mjs
//              writes them, lib/data/posts.ts draws them); its search title, description and share photo
//              are in content/wp/pages*.json, as for every copied page (SEO Pages edits the same record)
//   new        a post made in the CMS: the same file without "file", with its own search texts
//   guide      the 20 Reno guide articles: content/extra/reno-posts.json + content/extra/reno-posts/<id>.html
import { setOff } from './newEntry';
import { SEO_FILES, seoPagesJsonFromEdit } from './seoPages';
import { equal, textProblem, valueProblem } from './sitePages';

export const POSTS_FILE = 'content/extra/reno-posts.json';
export const postHtmlFile = (id: string) => `content/extra/reno-posts/${id}.html`;
export const BLOG_DIR = 'content/blog-posts';
export const POST_SITES = ['main', 'reno'] as const;
export type PostSite = (typeof POST_SITES)[number];
export type PostKind = 'wordpress' | 'new' | 'guide';
export const CATEGORIES = ['Cost & Financing', 'Laws & Permits', 'Design & Floor Plans', 'Planning & Building', 'Rental & Investment', 'Family & Retirement'];
/** The names a post can have now: a super admin adds to them (globals/BlogCategories.ts). CATEGORIES is what it began with */
export const CATEGORIES_FILE = 'content/settings/blog-categories.json';
export const categoriesOf = (source: string | undefined): string[] => (source === undefined ? CATEGORIES : (JSON.parse(source) as string[]));
export const categoriesText = (names: string[]) => JSON.stringify(names, null, 2) + '\n';
/** The name in the blog page's filter, as slugOf in lib/data/postEdits.ts makes it */
const categorySlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** Why this list cannot be saved, or null. `was`: the list as it is */
export function categoriesProblem(names: string[], was: string[]): string | null {
  if (!names.length) return 'The blog needs at least one category.';
  // the filter's own two buttons
  const slugs = new Map([['all', 'All Articles'], ['featured', 'Featured']]);
  for (const name of names) {
    if (!name) return 'A category has no name.';
    const slug = categorySlug(name);
    if (slugs.has(slug)) return `“${name}” is there twice: “${slugs.get(slug)}” is the same in the filter of the blog page.`;
    slugs.set(slug, name);
    if (was.includes(name)) continue;
    if (!slug) return `“${name}” needs letters or numbers.`;
    if (name.length > 40) return `“${name}” is too long: 40 characters at most.`;
    // the same name is on the Reno blog
    const p = /[<>{}`$\\"]|&#?\w+;/.test(name) ? 'holds code. Use only letters, numbers, spaces and & , . - / ( )' : textProblem(name, '', 'text', '/reno/blog/');
    if (p) return `“${name}” ${p}.`;
  }
  return null;
}

type Obj = Record<string, any>;
/** One part of the article: its heading, its name in the menu beside the article when that is another, its text */
export interface PostPart { id: string; title: string; nav?: string; html: string }
/** What an editor can change, as the form's fields. `title` is what Google shows, `h1` the title on the page. */
export interface PostValues {
  h1: string; category: string; date: string; photo: string; photoAlt: string; body: PostPart[];
  title: string; description: string; approved: boolean; hidden: boolean;
}
export const POST_LABELS: Record<keyof PostValues, string> = {
  h1: 'Title', category: 'Category', date: 'Date', photo: 'Photo', photoAlt: 'What the photo shows', body: 'Article', title: 'Google title', description: 'Google description', approved: 'Show in search engines', hidden: 'Take off the website',
};

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
const decode = (s: string) => s.replace(/&(#\d+|amp|lt|gt|quot|apos|nbsp);/g, (_, e: string) => (e[0] === '#' ? String.fromCodePoint(Number(e.slice(1))) : entities[e]!));
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tidy = (s: string) => decode(s).replace(/\s+/g, ' ').trim();
/** The database gives keys back in its own order, and empty ones as null */
const cleanPart = (p: Obj): PostPart => ({ id: String(p.id ?? ''), title: String(p.title ?? '').trim(), ...(p.nav && p.nav !== p.title ? { nav: String(p.nav).trim() } : {}), html: String(p.html ?? '').trim() });

/** The form's values, whatever they came through (form, database) */
export function postValues(doc: Obj): PostValues {
  return {
    h1: String(doc.h1 ?? '').trim(), category: doc.category ?? '', date: doc.date ?? '', photo: doc.photo ?? '', photoAlt: doc.photoAlt ?? '',
    body: Array.isArray(doc.body) ? doc.body.map(cleanPart) : [],
    title: String(doc.title ?? '').trim(), description: String(doc.description ?? '').trim(), approved: doc.approved !== false && doc.approved !== null, hidden: Boolean(doc.hidden),
  };
}

export const isoDay = (date: string): string => new Date(`${date} 12:00 UTC`).toISOString().slice(0, 10);

// ---- posts copied from live, and new ones

export const blogFile = (site: PostSite, slug: string) => `${BLOG_DIR}/${site}/${slug}.json`;
export const blogPath = (site: PostSite, slug: string) => `${site === 'reno' ? '/reno' : ''}/${slug}/`;

/** `seo`: the page's record in content/wp/pages*.json, for a copied post */
export function postFromFile(site: PostSite, slug: string, source: string, seo?: Obj) {
  const p = JSON.parse(source) as Obj;
  const copied = Boolean(p.file);
  if (copied && !seo) throw new Error(`${p.path}: no record in ${SEO_FILES[site]}`);
  return {
    kind: (copied ? 'wordpress' : 'new') as PostKind,
    site, slug, path: p.path as string,
    h1: p.title as string, category: p.category as string, date: p.date as string,
    photo: p.photo.url as string, photoAlt: (p.photo.alt ?? '') as string, photoWidth: (p.photo.width ?? null) as number | null, photoHeight: (p.photo.height ?? null) as number | null,
    body: p.parts as PostPart[],
    title: (copied ? seo!.title : p.searchTitle) as string,
    description: ((copied ? seo!.description : p.description) ?? '') as string,
    approved: copied ? !/noindex/.test(seo!.robots ?? '') : p.approved !== false,
    hidden: Boolean(p.hidden),
  };
}

type Size = { photoWidth?: number | null; photoHeight?: number | null };
/** The post's file with `v` in it. `source` null: a new post's first publish */
export function postFileText(source: string | null, path: string, v: PostValues, size: Size): { text: string; changed: boolean } {
  const was = source === null ? null : (JSON.parse(source) as Obj);
  const photo = was && was.photo.url === v.photo ? { ...was.photo, alt: v.photoAlt } : { url: v.photo, alt: v.photoAlt, ...(size.photoWidth && size.photoHeight ? { width: size.photoWidth, height: size.photoHeight } : {}) };
  const parts = was && equal(was.parts, v.body) ? was.parts : v.body;
  const next: Obj = { ...(was ?? { path }), title: v.h1, category: v.category, date: v.date, photo, parts };
  if (!next.file) Object.assign(next, { searchTitle: v.title, description: v.description, approved: v.approved });
  setOff(next, v.hidden);
  if (was && equal(was, next)) return { text: source!, changed: false };
  return { text: JSON.stringify(next, null, 2) + '\n', changed: true };
}

/** content/wp/pages*.json with a copied post's search texts; its share photo follows the post's photo */
export function postSeoText(source: string, path: string, v: PostValues): { text: string; changed: boolean } {
  return seoPagesJsonFromEdit(source, path, { title: v.title, description: v.description });
}

// ---- the Reno guide articles

const PART = /<section class="adu-blog-section" id="([^"]+)">([\s\S]*?)<\/section>/g;
const HEAD = /^\s*<h2\b[^>]*>([\s\S]*?)<\/h2>/;
const TEXT = /^(\s*<div class="section-text">)([\s\S]*)(<\/div>\s*)$/;

export function guideParts(html: string, menu: Obj[]): PostPart[] {
  return [...html.matchAll(PART)].map(([, id, body]) => {
    const head = body!.match(HEAD);
    const own = body!.slice(head?.[0].length ?? 0).match(TEXT);
    if (!own) throw new Error(`part ${id} is not a heading with a text`);
    return cleanPart({ id, title: head ? tidy(head[1]!) : '', nav: menu.find((s) => s.id === id)?.title, html: own[2] });
  });
}
/** The article's HTML with the changed parts; the others stay byte for byte */
function guideHtml(source: string, was: PostPart[], now: PostPart[]): string {
  const old = new Map([...source.matchAll(PART)].map((m) => [m[1]!, m[0]]));
  const write = (p: PostPart): string => {
    const before = was.find((x) => x.id === p.id);
    const chunk = old.get(p.id);
    if (before && chunk && before.title === p.title && before.html === p.html) return chunk;
    return `<section class="adu-blog-section" id="${p.id}">\n${p.title ? `  <h2>${esc(p.title)}</h2>\n` : ''}  <div class="section-text">\n    ${p.html}\n  </div>\n</section>`;
  };
  if (equal(was.map((p) => p.id), now.map((p) => p.id))) return source.replace(PART, (_, id: string) => write(now.find((p) => p.id === id)!));
  return `${now.map(write).join('\n\n')}\n`;
}

export function postFromGuide(entry: Obj, html: string) {
  return {
    kind: 'guide' as PostKind, site: 'reno' as PostSite, slug: entry.id as string, path: entry.path as string,
    h1: (entry.h1 || entry.title) as string, category: (entry.category ?? '') as string, date: (entry.date ?? '') as string,
    photo: (entry.photo ?? '') as string, photoAlt: (entry.photoAlt ?? '') as string, photoWidth: null, photoHeight: null,
    body: guideParts(html, entry.sections ?? []),
    title: (entry.title ?? '') as string, description: (entry.description ?? '') as string, approved: Boolean(entry.approved), hidden: Boolean(entry.hidden),
  };
}

export function guideFilesFromEdit(json: string, html: string, id: string, v: PostValues): { json: string; html: string; changed: boolean } {
  let nextHtml = html;
  const list = (JSON.parse(json) as Obj[]).map((e) => {
    if (e.id !== id) return e;
    const was = postFromGuide(e, html);
    const out: Obj = { ...e, category: v.category, title: v.title, description: v.description, date: v.date, photo: v.photo, photoAlt: v.photoAlt, approved: v.approved };
    if (e.h1 || v.h1 !== e.title) out.h1 = v.h1;
    setOff(out, v.hidden);
    if (v.date !== e.date) out.isoDate = isoDay(v.date);
    if (!equal(was.body, v.body)) {
      nextHtml = guideHtml(html, was.body, v.body);
      out.sections = v.body.filter((p) => p.title).map((p) => ({ id: p.id, title: p.nav || p.title }));
    }
    return out;
  });
  const nextJson = JSON.stringify(list, null, 2) + (json.endsWith('\n') ? '\n' : '');
  return { json: nextJson, html: nextHtml, changed: nextJson !== json || nextHtml !== html };
}

// ---- checks before a publish

const DATE = /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}$/;
export const isPostDate = (s: string) => DATE.test(s) && !Number.isNaN(Date.parse(s)) && new Date(`${s} 12:00 UTC`).getUTCDate() === Number(s.match(/ (\d+),/)![1]);

/** Why these values cannot go on the website, or null. `was`: what it shows now (null: a new post). Only changed values
 *  are looked at. */
export function postProblem(kind: PostKind, path: string, was: PostValues | null, v: PostValues, categories = CATEGORIES): string | null {
  const field = (label: string, now: string, k: 'text' | 'rich' | 'photo' = 'text') => ({ at: '', kind: k, label, now, own: true });
  for (const k of ['h1', 'title'] as const) {
    if (was && was[k] === v[k]) continue;
    const p = valueProblem(field(POST_LABELS[k], was?.[k] ?? ''), v[k], path);
    if (p) return `${POST_LABELS[k]} ${p}.`;
  }
  if (!was || was.description !== v.description) {
    if (v.description.length < 50) return 'Google description needs at least 50 characters: one or two sentences about the post.';
    const p = valueProblem(field('', was?.description ?? ''), v.description, path);
    if (p) return `Google description ${p}.`;
  }
  if ((!was || was.category !== v.category) && !categories.includes(v.category)) return 'Pick a category.';
  if ((!was || was.date !== v.date) && !isPostDate(v.date)) return 'Pick a date.';
  if (!was || was.photo !== v.photo || was.photoAlt !== v.photoAlt) {
    if (!v.photo) return 'Choose a photo.';
    const p = valueProblem(field('Photo', '', 'photo'), { src: v.photo, alt: v.photoAlt }, path);
    if (p) return `The photo ${p}.`;
  }
  if (!was || !equal(was.body, v.body)) {
    if (!v.body.length) return 'The article is empty.';
    const ids = v.body.map((p) => p.id);
    if (ids.some((id, i) => !/^[a-z][\w-]*$/i.test(id) || ids.indexOf(id) !== i)) return 'Two parts of the article have the same name. Remove one and add it again.';
    for (const [i, part] of v.body.entries()) {
      const old = was?.body.find((p) => p.id === part.id);
      if (old && equal(old, part)) continue;
      const name = `Part ${i + 1} of the article${part.title ? ` (“${part.title}”)` : ''}`;
      if (!part.title && i > 0 && !(old && !old.title)) return `${name} needs a heading.`;
      const p = (part.title && valueProblem(field('', old?.title ?? ''), part.title, path)) || (part.nav && valueProblem(field('', old?.nav ?? ''), part.nav, path)) || valueProblem(field('', old?.html ?? '', 'rich'), part.html, path);
      if (p) return `${name} ${p}.`;
    }
  }
  return null;
}

// ---- the address of a new post

/** Folders of the website, and pages built in its code */
export const RESERVED = ['admin', 'api', 'wp', 'wp-css', 'wp-data', 'wp-svg', 'wp-admin', 'wp-content', 'wp-json', 'sitemap', 'robots', 'feed', 'cities', 'city', 'category', 'author', 'packages', 'promo', 'project', 'projects', 'blog', 'events', 'event', 'models', 'model-category', 'contact', 'financing-2', 'garage-conversion', 'reno', 'main', 'imkhome'];
