// Reads a blog post copied from live (Elementor layout 2068) for scripts/extract-copies.mjs.
import { attr, byDataId, byOpening, inner, plain } from '@/lib/html/elements';
import { articleOf, navOf } from '@/lib/html/postFields.mjs';
import { readPost } from './postValues.mjs';
import type { PagePath } from '@/types/content';
import type { PostCopy, PostShared } from '@/types/pageCopy';
import type { PostImage } from '@/types/post';

// Elementor ids of the parts of the shared post layout (WordPress template 2068)
const PART = { badge: '04d5c97', date: '0fd5869', title: 'e3557eb', image: 'c95e554', article: '38afeb2', related: 'b7c9339' } as const;
// around the blocks every post of a site shows
const RELATED = '503a512';
const CTA = '03f0ac8';

function imageFrom(tag: string): PostImage | undefined {
  const src = attr(tag, 'src');
  const width = Number(attr(tag, 'width'));
  const height = Number(attr(tag, 'height'));
  if (!src || !width || !height) return undefined;
  return { src, alt: plain(attr(tag, 'alt') ?? ''), width, height, srcSet: attr(tag, 'srcset'), sizes: attr(tag, 'sizes'), className: attr(tag, 'class') ?? '' };
}

/** The reviews wall and the common questions */
function readShared(html: string, where: string): PostShared {
  const fail = (what: string) => new Error(`${where}: no ${what}`);
  const related = byDataId(html, RELATED);
  const cta = byDataId(html, CTA);
  if (!related || !cta) throw fail('related posts or call-to-action container');
  // the reviews wall is whatever sits between the related posts and the call-to-action
  const reviews = html.slice(html.indexOf(related) + related.length, html.indexOf(cta)).trim();
  const faq = byOpening(html.slice(html.indexOf(cta)), /<section class="imk-faq">/);
  if (!reviews || !faq) throw fail('reviews or questions');
  return { reviews, faq };
}

/** What content/page-copies/posts/ keeps of a blog post copied from live, or undefined when it is not one. `drawn`: the
 *  post has no file in content/blog-posts/ (content/live-pages/ draws it); `shared`: also the blocks all posts show */
export function readPostCopy(p: PagePath, id: string, html: string, category: string, drawn: boolean, shared: boolean): PostCopy | undefined {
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
  const was = readPost(html);
  if (!was) return undefined;
  const menu = [...nav.matchAll(/<a href="#([^"]+)">([\s\S]*?)<\/a>/g)].map((m) => ({ anchor: m[1]!, label: plain(m[2]!) }));
  const body = inner(content).trim();
  const same = articleOf(was.parts) === body && JSON.stringify(navOf(was.parts)) === JSON.stringify(menu);
  return {
    path: p,
    id,
    rootClass,
    was: { title: was.title, category: was.category, date: was.date, photo: { url: was.photo.url, alt: was.photo.alt } },
    badge: { kind: badge[1] as 'category' | 'featured', label: plain(badge[2]!) },
    image,
    related: [...related.matchAll(/<article>\s*<a href="([^"]+)"/g)].map((m) => m[1] as PagePath),
    ...(after.trim() && { afterArticleHtml: after.trim() }),
    ...((drawn || !same) && { bodyHtml: body }),
    ...(drawn && { only: { category, nav: menu } }),
    ...(shared && { shared: readShared(html, p) }),
  };
}
