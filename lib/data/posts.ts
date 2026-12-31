// Every blog post in one shape (types/post.ts):
//   the posts copied from live, main site and /reno/: text and photo from content/blog-posts/ (edited in the CMS), photo
//     sizes, related posts and classes from content/page-copies/posts/
//   the posts made in the CMS (content/blog-posts/, files without "file")
//   the new Reno articles written as data (content/extra/reno-posts.json + content/extra/reno-posts/<id>.html)
//   the articles of an office site outside California, written the same way (content/extra/office-posts.json +
//     content/extra/office-posts/<id>.html): the Phoenix office's Arizona guides, at /phoenix/<slug>/
import fs from 'node:fs';
import path from 'node:path';
import renoGuides from '@/content/extra/reno-posts.json';
import officeGuides from '@/content/extra/office-posts.json';
import { copies, PAGE } from '@/lib/images';
import { addedPosts, copiedPosts, type PostFile } from '@/lib/data/postEdits';
import { articleOf, navOf, partsOf } from '@/lib/html/postFields.mjs';
import { postPageTemplate } from '@/lib/templates/postPage';
import { pageCopies } from '@/lib/data/pageCopies';
import { list, pagePath, record, text } from '@/lib/data/validate';
import { isTakenOff } from '@/lib/takenOff.mjs';
import { nevadaText } from '@/lib/text/nevada';
import type { PagePath, SiteId } from '@/types/content';
import type { PostCopy } from '@/types/pageCopy';
import type { Post, PostImage } from '@/types/post';
import { withMainPhone } from '@/lib/text/phone';

// The captured Reno post the new Reno articles take their page record (header, styles) from
export const RENO_GUIDE_FRAME = '/reno/adu-construction-contract-checklist/';
// New articles have one photo size
const GUIDE_PHOTO = { width: 1376, height: 768, className: 'attachment-full size-full' };

const read = (...parts: string[]) => withMainPhone(fs.readFileSync(path.join(process.cwd(), 'content', ...parts), 'utf8'));

/** A post copied from live: its values as they are now, and the rest as it was copied. `e` is missing for a post drawn
 *  from content/live-pages/, whose cards on other posts still need it */
function fromFiles(copy: PostCopy, e: PostFile | undefined, site: SiteId): Post & { sourceId: string } {
  const t = site === 'reno' ? nevadaText : (s: string) => s;
  const { was, badge, image } = copy;
  const category = t(e ? e.category : copy.only!.category);
  const photo = e?.photo ?? was.photo;
  const nav = e ? navOf(e.parts) : copy.only!.nav;
  const { bodyHtml } = copy;
  const asCopied = bodyHtml !== undefined && (!e || JSON.stringify(partsOf(bodyHtml, nav)) === JSON.stringify(e.parts));
  return {
    sourceId: copy.id,
    path: copy.path,
    site,
    layout: site,
    rootClass: copy.rootClass,
    badge: badge.kind === 'category' ? { ...badge, label: category } : { ...badge, label: t(badge.label) },
    category,
    dateLabel: e?.date ?? was.date,
    title: t(e?.title ?? was.title),
    image: photo.url === image.src ? { ...image, alt: t(photo.alt) } : photoOf(photo, t),
    nav: nav.map((n) => ({ ...n, label: t(n.label) })),
    bodyHtml: asCopied ? bodyHtml : articleOf(e!.parts),
    afterArticleHtml: copy.afterArticleHtml,
    related: copy.related,
  };
}

const photoOf = (p: PostFile['photo'], t: (s: string) => string): PostImage => ({
  src: p.url, alt: t(p.alt), ...GUIDE_PHOTO, ...(p.width && p.height ? { width: p.width, height: p.height } : {}), srcSet: copies(p.url) || undefined, sizes: PAGE,
});

/** The stored post a post made in the CMS takes its page record (header, styles) and shared blocks from */
export const newPostFrame = (site: SiteId): string => postPageTemplate(site).sharedFrom!;

/** A post made in the CMS: the layout of its site's other posts */
function fromNew(p: PostFile, site: SiteId, rootClass: string): Post & { sourceId: string } {
  const t = site === 'reno' ? nevadaText : (s: string) => s;
  const category = t(p.category);
  return {
    sourceId: `extra:${p.path}`,
    path: p.path,
    site,
    layout: site,
    rootClass,
    badge: { kind: 'category', label: category },
    category,
    dateLabel: p.date,
    title: t(p.title),
    image: photoOf(p.photo, t),
    nav: navOf(p.parts).map((n) => ({ ...n, label: t(n.label) })),
    bodyHtml: articleOf(p.parts),
    related: [],
  };
}

function fromGuide(value: unknown, i: number, frameClass: string): Post & { sourceId: string } {
  const where = `content/extra/reno-posts.json[${i}]`;
  const e = record(value, where);
  const id = text(e, 'id', where);
  const p = pagePath(e.path, `${where}.path`);
  const title = text(e, 'title', where);
  const t = nevadaText;
  const src = text(e, 'photo', where);
  const photo = { src, ...GUIDE_PHOTO, srcSet: copies(src) || undefined, sizes: PAGE };
  const category = t(typeof e.category === 'string' && e.category.trim() ? e.category.trim() : 'Reno ADU Guide');
  return {
    sourceId: `extra:${p}`,
    path: p,
    site: 'reno',
    layout: 'renoGuide',
    rootClass: frameClass,
    badge: { kind: 'category', label: category },
    category,
    dateLabel: text(e, 'date', where),
    title: t(typeof e.h1 === 'string' && e.h1.trim() ? e.h1.trim() : title),
    image: { ...photo, alt: t(typeof e.photoAlt === 'string' && e.photoAlt.trim() ? e.photoAlt.trim() : title) },
    nav: list(e, 'sections', where, (s, at) => {
      const section = record(s, at);
      return { anchor: text(section, 'id', at), label: t(text(section, 'title', at)) };
    }),
    bodyHtml: read('extra', 'reno-posts', `${id}.html`).trim(),
    related: [],
    faq: list(e, 'faq', where, (f, at) => {
      const item = record(f, at);
      return { question: t(text(item, 'q', at)), answerHtml: text(item, 'a', at) };
    }),
  };
}

/** An office article (content/extra/office-posts.json): drawn like a Reno guide, with its office's section list */
function fromOfficeGuide(value: unknown, i: number, frameClass: string): Post & { sourceId: string } {
  const where = `content/extra/office-posts.json[${i}]`;
  const e = record(value, where);
  const id = text(e, 'id', where);
  const p = pagePath(e.path, `${where}.path`);
  const office = text(e, 'office', where);
  if (office !== 'phoenix' || !p.startsWith('/phoenix/')) throw new Error(`${where}: only the Phoenix office has articles (/phoenix/…)`);
  const title = text(e, 'title', where);
  const src = text(e, 'photo', where);
  const photo = { src, ...GUIDE_PHOTO, srcSet: copies(src) || undefined, sizes: PAGE };
  const category = typeof e.category === 'string' && e.category.trim() ? e.category.trim() : 'Arizona ADU Guide';
  return {
    sourceId: `extra:${p}`,
    path: p,
    site: 'main',
    layout: 'phoenixGuide',
    rootClass: frameClass,
    badge: { kind: 'category', label: category },
    category,
    dateLabel: text(e, 'date', where),
    title: typeof e.h1 === 'string' && e.h1.trim() ? e.h1.trim() : title,
    image: { ...photo, alt: typeof e.photoAlt === 'string' && e.photoAlt.trim() ? e.photoAlt.trim() : title },
    nav: list(e, 'sections', where, (s, at) => {
      const section = record(s, at);
      return { anchor: text(section, 'id', at), label: text(section, 'title', at) };
    }),
    bodyHtml: fs.readFileSync(path.join(process.cwd(), 'content', 'extra', 'office-posts', `${id}.html`), 'utf8').trim(),
    related: [],
    faq: list(e, 'faq', where, (f, at) => {
      const item = record(f, at);
      return { question: text(item, 'q', at), answerHtml: text(item, 'a', at) };
    }),
  };
}

let cache: Map<PagePath, Post & { sourceId: string }> | undefined;
function posts() {
  if (cache) return cache;
  cache = new Map();
  for (const site of ['main', 'reno'] as const) {
    const files = copiedPosts(site);
    for (const copy of pageCopies('posts', site).values()) {
      const e = files.get(copy.path);
      if (!e && !copy.only) throw new Error(`content/page-copies/posts/${site}/: ${copy.path} has no file in content/blog-posts/`);
      cache.set(copy.path, fromFiles(copy, e, site));
    }
  }
  const frame = cache.get(RENO_GUIDE_FRAME);
  if (!frame) throw new Error(`lib/data/posts.ts: the frame of the new Reno articles, ${RENO_GUIDE_FRAME}, is not a readable post`);
  for (const site of ['main', 'reno'] as const) {
    const like = cache.get(newPostFrame(site) as PagePath);
    if (!like) throw new Error(`lib/data/posts.ts: ${newPostFrame(site)} is not a readable post`);
    const added = addedPosts(site).map((p) => fromNew(p, site, like.rootClass));
    for (const post of added) {
      if (cache.has(post.path)) throw new Error(`Post ${post.path} is defined twice`);
      cache.set(post.path, post);
    }
    // "More articles": the newest others, as WordPress showed them
    const newest = [...cache.values()].filter((p) => p.site === site && !isTakenOff(p.path)).sort((a, b) => Date.parse(b.dateLabel) - Date.parse(a.dateLabel)).map((p) => p.path);
    for (const post of added) post.related = newest.filter((p) => p !== post.path).slice(0, 3);
    // the newest others also take the place of posts taken off the website
    for (const post of cache.values()) {
      if (post.site !== site || !post.related.some(isTakenOff)) continue;
      const on = post.related.filter((p) => !isTakenOff(p));
      post.related = [...on, ...newest.filter((p) => p !== post.path && !on.includes(p)).slice(0, post.related.length - on.length)];
    }
  }
  withMainPhone(renoGuides as unknown[]).forEach((g, i) => {
    const post = fromGuide(g, i, frame.rootClass);
    if (cache!.has(post.path)) throw new Error(`Post ${post.path} is defined twice`);
    cache!.set(post.path, post);
  });
  const officeFrame = cache.get(newPostFrame('main') as PagePath)!;
  (officeGuides as unknown[]).forEach((g, i) => {
    const post = fromOfficeGuide(g, i, officeFrame.rootClass);
    if (cache!.has(post.path)) throw new Error(`Post ${post.path} is defined twice`);
    cache!.set(post.path, post);
  });
  return cache;
}

/** The post drawn at this address, if `recordId` is the page record it was read from */
export function getPost(path: string, recordId?: string): Post | undefined {
  const post = posts().get(path as PagePath);
  return post && (recordId === undefined || post.sourceId === recordId) ? post : undefined;
}

export const allPosts = (): Post[] => [...posts().values()];
