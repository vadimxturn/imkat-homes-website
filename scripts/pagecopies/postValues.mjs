// The editable values of a blog post copied from live (Elementor layout 2068), for scripts/extract-copies.mjs.
import { attr, inside, tidy } from '../../lib/html/eventFields.mjs';
import { partsOf } from '../../lib/html/postFields.mjs';

const DATE = '0fd5869';
const TITLE = 'e3557eb';
const PHOTO = 'c95e554';
const BADGE = '04d5c97';
const ARTICLE = '38afeb2';

/** @returns {import('../../lib/html/postFields.mjs').PostFields | null} null when the HTML is not a post of this layout. A featured post's badge hides its
 *  category: "" */
export function readPost(html) {
  const part = (id) => { const r = inside(html, id); return r && html.slice(...r); };
  const badge = part(BADGE)?.match(/<span class="post-badge (category|featured)">([^<]*)<\/span>/);
  const date = part(DATE)?.match(/<time>([^<]+)<\/time>/)?.[1];
  const title = part(TITLE)?.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  const img = part(PHOTO)?.match(/<img\b[^>]*>/)?.[0];
  const article = part(ARTICLE);
  if (!badge || !date || !title || !img || !article?.includes('<div class="adu-blog-content">')) return null;
  const nav = [...article.matchAll(/<li>\s*<a href="#([^"]+)">([\s\S]*?)<\/a>\s*<\/li>/g)].map((m) => ({ anchor: m[1], label: tidy(m[2]) }));
  return {
    title: tidy(title),
    category: badge[1] === 'category' ? tidy(badge[2]) : '',
    date: tidy(date),
    photo: { url: attr(img, 'src'), alt: attr(img, 'alt'), width: Number(attr(img, 'width')), height: Number(attr(img, 'height')) },
    parts: partsOf(article, nav),
  };
}
