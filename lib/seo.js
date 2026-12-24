// Small fixes applied while rendering, so the captured WordPress HTML and pages.json stay untouched.

import oldMedia from '@/content/extra/old-media.json';
import { franchises } from '@/lib/franchises.mjs';
import reviews from '@/content/reviews.json';
import { isTakenOff } from '@/lib/takenOff.mjs';

const ENTITIES = { '&amp;': '&', '&nbsp;': ' ', '&quot;': '"', '&#39;': "'", '&lt;': '<', '&gt;': '>' };

const text = (html) =>
  html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:amp|nbsp|quot|#39|lt|gt);/g, (e) => ENTITIES[e])
    .replace(/\s+/g, ' ')
    .trim();

function shorten(s, max = 155) {
  if (s.length <= max) return s;
  const sentence = s.slice(0, max).match(/^.{70,}(?<!\b(?:sq|ft|St|Dr|Ave|a\.m|p\.m))[.!?](?=\s)/i);
  if (sentence) return sentence[0];
  return s.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:–-]+$/, '') + '…';
}

// Meta description for pages that have none in WordPress, taken from the page's own copy.
export function describe(html, title = '') {
  // event intro / project details text widgets, the same ids the CMS templates use
  const own = html.match(/data-id="(?:62789c8|86b0435)"[^>]*>([\s\S]*?)<\/div>/);
  let intro = own ? text(own[1]) : '';
  if (intro && intro.length < 60) intro = `${title.split(/ - | \| /)[0].trim()} by IMKAT Homes. ${intro}`;
  const paragraphs = [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((m) => text(m[1]));
  const found = [intro, ...paragraphs].find((s) => s.length >= 60);
  return found ? shorten(fixRetirement(found)) : undefined;
}

// Meaning for images whose captured markup has no alt attribute; anything else unlabelled is decorative.
const ALT = [
  [/Luxury-ADU-Visualization-Mar-10-2026\.webp/, 'ADU Model A1'],
  [/Luxury-ADU-Visualization-Mar-10-2026-1\.webp/, 'ADU Model A2'],
  [/MODEL-([ABC]\d)/, 'ADU Model $1'],
  [/uploads\/2026\/06\/\d+\/(?:DSC|DJI)/, 'Tiny home built by IMKAT Homes'],
];

export function withAlt(html) {
  return html.replace(/<img\b(?![^>]*\balt=)[^>]*>/g, (tag) => {
    const src = tag.match(/\bsrc="([^"]*)"/)?.[1] || '';
    let alt = '';
    for (const [re, label] of ALT) {
      const m = src.match(re);
      if (m) { alt = label.replace('$1', m[1] || ''); break; }
    }
    return tag.replace('<img', `<img alt="${alt}"`);
  });
}

// FAQ rich-result data built from the questions actually shown on the page.
export function faqSchema(html) {
  const mainEntity = [...html.matchAll(/<summary><span>([\s\S]*?)<\/span>[\s\S]*?<div class="imk-faq__a">([\s\S]*?)<\/details>/g)].map((m) => ({
    '@type': 'Question',
    name: text(m[1]),
    acceptedAnswer: { '@type': 'Answer', text: text(m[2]) },
  }));
  return JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity });
}

// Files captured from the old WordPress server, which goes away when the domain moves here.
// content/extra/old-media.json lists where each one lives now. `origin` makes the new address absolute (search data).
export function localMedia(s, origin = '') {
  return s.replace(/https?:\\?\/\\?\/(?:www\.)?imkatconstruction\.com[^"'\s<>),]*?\/uploads\\?\/[^"'\s<>),]+/g, (url) => {
    const now = oldMedia[url.replace(/\\\//g, '/')];
    return now ? (now.startsWith('/') ? origin + now : now) : url;
  });
}

// A search and replace on WordPress turned the word "retirement" into the page address "adu-retirement" in sentences
export const fixRetirement = (s) => s.replace(/(?<=[\s>(“"])adu-retirement(?=[\s,.;:?!)<])(?![^<]*>)/g, 'retirement');

// Slips in the captured copy
export function fixCopy(html) {
  return fixRetirement(html)
    .replace(/(<span class="elementor-icon-list-text">\s*[\d,]+ sq)(\s*<\/span>)/g, '$1 ft$2')
    .replace(/<p>We IMKAT is one of/g, '<p>IMKAT is one of')
    // a stray space before a comma or question mark, after a bold or linked word
    .replace(/\s*((?:<\/(?:span|a|b|strong|em)>)+)\s+([,;?!])(?=\s|<)/g, '$1$2')
    .replace(/Build Your\s+Own ADU\s+\?/g, 'Build Your Own ADU?')
    .replace(/<b>california adu builders<\/b>/g, '<b>California ADU builders</b>')
    .replace(/As full-service adu builders/g, 'As full-service ADU builders')
    // One ADU count everywhere (owner, 2026-12-13). Homeowner, family and plan counts are other numbers and stay.
    .replace(/\b(?:150|200)\+(?=(?:\s|&nbsp;)(?:builds\b|(?:completed|finished) (?:ADUs?|projects)\b|units across\b|times\b))/g, '250+')
    .replace(/<strong>200\+<\/strong>(?=<span>ADUs built)/g, '<strong>250+</strong>');
}

// The Google rating shown next to the reviews (content/reviews.json) is the one to use on every main-site page.
// Reno has its own Google listing, so /reno/ pages keep their own figures.
export function oneRating(html) {
  return html.replace(/\b4\.9(?=(?:\s|&nbsp;|<\/?[a-z][^>]*>)*(?:★|(?:(?:star )?rating )?(?:on )?Google\b|star))/g, String(reviews.rating));
}

// Links captured with the full live domain stay on this site when the page exists here.
export function localLinks(html, paths) {
  return html.replace(/href="https:\/\/(?:www\.)?imkatconstruction\.com(\/[^"?#]*)/g, (all, p) => {
    let key = p.endsWith('/') ? p : p + '/';
    try { key = decodeURI(key); } catch {}
    // a page taken off the website: redirects.mjs sends it to its list
    if (paths.has(key) || isTakenOff(key)) return `href="${p}`;
    // category and photo pages of the old site: redirects.mjs sends them to the matching page here
    if (/^(\/reno)?\/(category|model_category)\/|^(\/reno)?\/(project\/larch-adu\/[^/]+-edit|grass-instead|chatgpt-image|fairway-dji)/.test(key)) return `href="${p}`;
    // Reno posts link to Reno copies of California pages that never existed; use the main site's page
    const main = key.replace(/^\/reno(?=\/)/, '');
    return main !== key && paths.has(main) && /^\/(cities|garage-conversion-cost)/.test(main) ? `href="${encodeURI(main)}` : all;
  });
}

// Reno pages carry the same title twice (desktop and phone hero). Keep one real <h1>; the copy keeps its look
// and its heading role, so phones and screen readers notice no difference.
export function singleH1(html) {
  let first = null;
  return html.replace(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/g, (all, attrs, inner) => {
    if (first === null) { first = text(inner); return all; }
    return text(inner) === first ? `<div role="heading" aria-level="1" style="text-wrap:balance"${attrs}>${inner}</div>` : all;
  });
}

// Links that hold only a logo, an icon or a photo say nothing to a screen reader: name them after where they go.
const OUTSIDE = [[/facebook\.com/, 'IMKAT Homes on Facebook'], [/instagram\.com/, 'IMKAT Homes on Instagram']];
// the home pages of the main site, Reno and each office franchise (content/franchises/)
const HOMES = { '/': 'IMKAT Homes, home page', '/reno/': 'IMKAT Homes Reno, home page', ...Object.fromEntries(franchises.map((f) => [`/${f.site}/`, `IMKAT Homes ${f.name}, home page`])) };
/** What a link that holds no text is called: the page it leads to (its title before " | " or " - ") */
export function linkName(href, titleOf) {
  const key = href.endsWith('/') ? href : href + '/';
  return OUTSIDE.find(([re]) => re.test(href))?.[1] || HOMES[key] || (href.startsWith('/') && titleOf(key)?.split(/ [-|] /)[0].trim()) || undefined;
}
export function nameLinks(html, titleOf) {
  return html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g, (all, attrs, inner) => {
    if (/\b(?:aria-label|aria-hidden|title)=/.test(attrs) || text(inner) || /\balt="[^"]+"|aria-label|<title>/.test(inner)) return all;
    const name = linkName(attrs.match(/\bhref="([^"]*)"/)?.[1] || '', titleOf);
    return name ? `<a aria-label="${name.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;')}"${attrs}>${inner}</a>` : all;
  });
}
