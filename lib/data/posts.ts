// Every blog post in one shape (types/post.ts):
//   captured WordPress posts of the main site and of /reno/ (content/wp/pages*.json + content/wp/html/)
//     with the values edited in the CMS (content/blog-posts/, lib/data/postEdits.ts) in place of the stored ones
//   the posts made in the CMS (content/blog-posts/, files without a stored page)
//   the new Reno articles written as data (content/extra/reno-posts.json + content/extra/reno-posts/<id>.html)
// A captured post is read only when its layout is the shared post layout; any other stays a captured page.
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import renoGuides from '@/content/extra/reno-posts.json';
import { copies, PAGE } from '@/lib/images';
import { addedPosts, postEdit, type PostFile } from '@/lib/data/postEdits';
import { articleOf, navOf } from '@/lib/html/postFields.mjs';
import { postPageTemplate } from '@/lib/templates/postPage';
import { attr, byDataId, byOpening, inner, plain } from '@/lib/html/elements';
import { list, pagePath, record, text } from '@/lib/data/validate';
import { nevadaText } from '@/lib/text/nevada';
import type { PageRecord, PagePath, SiteId } from '@/types/content';
import type { Post, PostImage } from '@/types/post';

// Elementor ids of the parts of the shared post layout (WordPress template 2068)
const PART = { badge: '04d5c97', date: '0fd5869', title: 'e3557eb', image: 'c95e554', article: '38afeb2', related: 'b7c9339' } as const;
// The captured Reno post the new Reno articles take their page record (header, styles) from
export const RENO_GUIDE_FRAME = '/reno/adu-construction-contract-checklist/';
// New articles have one photo size
const GUIDE_PHOTO = { width: 1376, height: 768, className: 'attachment-full size-full' };

const read = (...parts: string[]) => fs.readFileSync(path.join(process.cwd(), 'content', ...parts), 'utf8');
const isPost = (page: PageRecord) => /\bsingle-post\b/.test(page.bodyClass);

function imageFrom(tag: string): PostImage | undefined {
  const src = attr(tag, 'src');
  const width = Number(attr(tag, 'width'));
  const height = Number(attr(tag, 'height'));
  if (!src || !width || !height) return undefined;
  return { src, alt: plain(attr(tag, 'alt') ?? ''), width, height, srcSet: attr(tag, 'srcset'), sizes: attr(tag, 'sizes'), className: attr(tag, 'class') ?? '' };
}

/** A captured post, or undefined when its HTML is not the shared post layout */
function fromCaptured(p: PagePath, page: PageRecord, site: SiteId): (Post & { sourceId: string }) | undefined {
  const html = read('wp', 'html', `${page.id}.html`);
  const rootClass = attr(html.match(/^\s*<div\b[^>]*>/)?.[0] ?? '', 'class');
  const badge = byDataId(html, PART.badge)?.match(/<span class="post-badge (category|featured)">([^<]*)<\/span>/);
  const dateLabel = byDataId(html, PART.date)?.match(/<time>([^<]+)<\/time>/)?.[1];
  const title = byDataId(html, PART.title)?.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  const imageTag = byDataId(html, PART.image)?.match(/<img\b[^>]*>/)?.[0];
  const article = byDataId(html, PART.article);
  const shortcode = article && byOpening(article, /<div class="elementor-shortcode">/);
  const wrapper = shortcode && byOpening(shortcode, /<div class="adu-blog-content-wrapper">/);
  // the wrapper comes first; anything after it (the cost calculator on one post) is kept as it is
  const [before, after] = shortcode && wrapper ? inner(shortcode).split(wrapper) : [];
  if (before?.trim() || after === undefined) return undefined;
  const nav = article && byOpening(article, /<div class="adu-blog-nav">/);
  const content = article && byOpening(article, /<div class="adu-blog-content">/);
  const related = byDataId(html, PART.related);
  const image = imageTag && imageFrom(imageTag);
  if (!rootClass || !badge || !dateLabel || !title || !image || !nav || !content || !related) return undefined;
  const t = site === 'reno' ? nevadaText : (s: string) => s;
  return {
    sourceId: page.id,
    path: p,
    site,
    layout: site,
    rootClass,
    badge: { kind: badge[1] as 'category' | 'featured', label: t(plain(badge[2]!)) },
    category: badge[1] === 'category' ? t(plain(badge[2]!)) : '',
    dateLabel: plain(dateLabel),
    title: t(plain(title)),
    image: { ...image, alt: t(image.alt) },
    nav: [...nav.matchAll(/<a href="#([^"]+)">([\s\S]*?)<\/a>/g)].map((m) => ({ anchor: m[1]!, label: t(plain(m[2]!)) })),
    bodyHtml: inner(content).trim(),
    afterArticleHtml: after.trim() || undefined,
    related: [...related.matchAll(/<article>\s*<a href="([^"]+)"/g)].map((m) => m[1] as PagePath),
  };
}

/** A stored post with the values changed in the CMS */
function edited<P extends Post>(post: P): P {
  const e = postEdit(post.path);
  if (!e) return post;
  const { now, changed } = e;
  const t = post.site === 'reno' ? nevadaText : (s: string) => s;
  const out = { ...post };
  if (changed.includes('title')) out.title = t(now.title);
  if (changed.includes('date')) out.dateLabel = now.date;
  if (changed.includes('category')) {
    out.category = t(now.category);
    if (out.badge.kind === 'category') out.badge = { ...out.badge, label: out.category };
  }
  if (changed.includes('photo')) out.image = now.photo.url === post.image.src ? { ...post.image, alt: t(now.photo.alt) } : photoOf(now.photo, t);
  if (changed.includes('parts')) {
    out.nav = navOf(now.parts).map((n) => ({ ...n, label: t(n.label) }));
    out.bodyHtml = articleOf(now.parts);
  }
  return out;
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

// A featured post's badge hides its category; WordPress named it in the root classes ("category-guide"), and the
// posts that show that category give its label
function fillCategories(found: Map<PagePath, Post>): void {
  const label = new Map<string, string>();
  const slugs = (post: Post) => [...post.rootClass.matchAll(/\bcategory-([a-z0-9-]+)/g)].map((m) => m[1]!).filter((s) => s !== 'featured');
  for (const post of found.values()) {
    const [slug] = slugs(post);
    if (post.badge.kind === 'category' && slug) label.set(slug, post.category);
  }
  for (const post of found.values()) {
    if (post.category) continue;
    const named = slugs(post).map((s) => label.get(s)).find(Boolean);
    if (!named) throw new Error(`lib/data/posts.ts: no category label for ${post.path} (${post.rootClass})`);
    post.category = named;
  }
}

let cache: Map<PagePath, Post & { sourceId: string }> | undefined;
function posts() {
  if (cache) return cache;
  cache = new Map();
  const captured: [Record<string, PageRecord>, SiteId][] = [
    [mainPages as Record<string, PageRecord>, 'main'],
    [renoPages as Record<string, PageRecord>, 'reno'],
  ];
  for (const [pages, site] of captured) {
    for (const [p, page] of Object.entries(pages)) {
      if (!isPost(page)) continue;
      const post = fromCaptured(pagePath(p, `content/wp/pages ${p}`), page, site);
      if (post) cache.set(post.path, edited(post));
    }
  }
  fillCategories(cache);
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
    const newest = [...cache.values()].filter((p) => p.site === site).sort((a, b) => Date.parse(b.dateLabel) - Date.parse(a.dateLabel)).map((p) => p.path);
    for (const post of added) post.related = newest.filter((p) => p !== post.path).slice(0, 3);
  }
  (renoGuides as unknown[]).forEach((g, i) => {
    const post = fromGuide(g, i, frame.rootClass);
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
