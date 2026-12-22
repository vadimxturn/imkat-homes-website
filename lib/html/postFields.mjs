// The values of a blog post (content/blog-posts/): its article from its parts, and its cards on other pages.
import { attribute, newPhoto, text, tidy } from './eventFields.mjs';

/** One part of the article. `title` is its heading ("" for the opening text), `nav` its name in the article's menu when
 *  that is not the heading, `html` its text.
 *  @typedef {{ id: string, title: string, nav?: string, html: string }} PostPart */
/** @typedef {{ url: string, alt: string, width?: number, height?: number }} PostPhoto */
/** @typedef {{ title: string, category: string, date: string, photo: PostPhoto, parts: PostPart[] }} PostFields */


/** The part's text and what is around it; parts do not hold other sections */
const PART = /<section class="adu-blog-section" id="([^"]+)">([\s\S]*?)<\/section>/g;
const HEAD = /^\s*<h2\b[^>]*>([\s\S]*?)<\/h2>/;

/** The parts of an article's HTML. An empty one (one post ends in it) is not a part.
 *  @param {string} html @param {{ anchor: string, label: string }[]} nav @returns {PostPart[]} */
export function partsOf(html, nav) {
  return [...html.matchAll(PART)].flatMap(([, id, body]) => {
    const head = body.match(HEAD);
    const title = head ? tidy(head[1]) : '';
    const rest = body.slice(head ? head[0].length : 0).trim();
    const own = rest.match(/^<div class="section-text">([\s\S]*)<\/div>$/);
    if (rest && !own) throw new Error(`part ${id} is not a heading with a text`);
    if (!title && !rest) return [];
    const label = nav.find((n) => n.anchor === id)?.label;
    return [{ id, title, ...(label !== undefined && label !== title && { nav: label }), html: own ? own[1].trim() : '' }];
  });
}

/** The article's HTML from its parts, with the markup of the live posts @param {PostPart[]} parts */
export const articleOf = (parts) =>
  parts
    .map((p) => `<section class="adu-blog-section" id="${attribute(p.id)}">\n${p.title ? `<h2 class="blog-section-title">${text(p.title)}</h2>\n` : ''}<div class="section-text">\n${p.html}\n</div>\n</section>`)
    .join('\n');
/** The article's menu: every part with a heading @param {PostPart[]} parts */
export const navOf = (parts) => parts.filter((p) => p.title).map((p) => ({ anchor: p.id, label: p.nav || p.title }));

/** The names of the values in `fields` that are not those of `was` @param {Omit<PostFields, 'parts'>} was @param {PostFields} fields */
export const postChanges = (was, fields) =>
  Object.keys(was).filter((k) => !(k === 'category' && !was.category) && (k === 'photo' ? was.photo.url !== fields.photo.url || was.photo.alt !== fields.photo.alt : JSON.stringify(was[k]) !== JSON.stringify(fields[k])));

const CARD = /<article>\s*<a href="([^"]+)">(?:(?!<\/article>)[\s\S])*?<div class="post-body-wrapper">(?:(?!<\/article>)[\s\S])*?<\/article>/g;
/** The post a card's link opens, as an address of this site */
export const cardPath = (href) => href.replace(/^https?:\/\/(?:www\.)?imkatconstruction\.com/, '').replace(/^\/(?:sacramento|san-jose|bay-area|walnut-creek)\//, '/');
/** The post cards in `html` @returns {{ path: string, card: string }[]} */
export const cardsIn = (html) => [...html.matchAll(CARD)].map((m) => ({ path: cardPath(m[1]), card: m[0] }));

/** A card with the changed values of its post. `category` is the changed one, or null.
 *  @param {string} card @param {{ title?: string, category?: string, date?: string, photo?: PostPhoto, sameFile?: boolean }} now */
export function writePostCard(card, now) {
  let out = card;
  const put = (re, value) => { out = out.replace(re, (_, a, b) => a + text(value) + b); };
  if (now.title !== undefined) put(/(<h3>)[\s\S]*?(<\/h3>)/, now.title);
  if (now.category !== undefined) put(/(<span class="post-category">)[^<]*(<\/span>)/, now.category);
  if (now.date !== undefined) put(/(<div class="post-publish-date">[\s\S]*?<p>)[^<]*(<\/p>)/, now.date);
  if (now.photo) out = out.replace(/<img\b[^>]*>/, (tag) => newPhoto(tag, now.photo, Boolean(now.sameFile)));
  return out;
}
/** @param {string} html @param {(path: string) => Parameters<typeof writePostCard>[1] | null | undefined} edited */
export const writePostCards = (html, edited) => html.replace(CARD, (card, href) => { const now = edited(cardPath(href)); return now ? writePostCard(card, now) : card; });
