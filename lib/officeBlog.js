// The blog page of an office site with articles of its own (content/extra/office-posts.json; the Phoenix office): the
// main blog page's layout with the office's articles in the list and the featured slider, and only the filter buttons
// of the categories those articles have. app.js filters the cards in the page (data-static) instead of loading the
// main blog's list.
import guides from '@/content/extra/office-posts.json';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const termOf = (category) => category.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ARROW = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2.94628 12.3744L12.1218 3.19878M12.3744 8.83881L12.3744 2.94625L6.48182 2.94628" stroke="#0F0F0F"/></svg>';
const DATE = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M9.16602 11.6667H13.3327M6.66602 11.6667H6.6735M10.8327 15.0001H6.66602M13.3327 15.0001H13.3252" stroke="#0F0F0F" stroke-width="1.25" stroke-linecap="square"/><path d="M13.75 1.66675V5.00008M6.25 1.66675V5.00008" stroke="#0F0F0F" stroke-width="1.25" stroke-linecap="square"/><path d="M17.5 3.33325H2.5V18.3333H17.5V3.33325Z" stroke="#0F0F0F" stroke-width="1.25" stroke-linecap="square"/><path d="M2.5 8.33325H17.5" stroke="#0F0F0F" stroke-width="1.25" stroke-linecap="square"/></svg>';

/** The articles of an office, newest first */
export const officePosts = (office) => guides.filter((g) => g.office === office).sort((a, b) => b.isoDate.localeCompare(a.isoDate));

const card = (g) =>
  `<article data-terms="all ${termOf(g.category)}"><a href="${g.path}"><div class="post-image"><img width="1376" height="768" src="${esc(g.photo)}" class="attachment-large size-large wp-post-image" alt="${esc(g.photoAlt || g.title)}" loading="lazy" decoding="async" /><div class="post-category-badge"><div class="post-categories"><span class="post-category">${esc(g.category)}</span></div></div></div><div class="post-body-wrapper"><div class="post-title-wrapper"><h3>${esc(g.h1 || g.title)}</h3><div class="link-icon">${ARROW}</div></div><div class="post-publish-date">${DATE}<p>${esc(g.date)}</p></div><div class="post-excerpt-wrapper"><p>${esc(g.description)}</p></div></div></a></article>`;

const slide = (g) =>
  `<div class="slide-item"><div class="slide-bg" style="background: url('${esc(g.photo)}') center / cover no-repeat,#FBF7F3;"><div class="slide-overlay"></div><div class="slide-content"><div class="post-meta-details"><div class="featured-badge"><span>FEATURED BLOG</span></div><div class="slide-date">${DATE.replace(/#0F0F0F/g, 'white')}<span>${esc(g.date)}</span></div></div><h2 class="slide-title">${esc(g.h1 || g.title)}</h2><p class="slide-excerpt"></p><a class="slide-btn" href="${g.path}">Read More</a></div></div></div>`;

export function officeBlogList(html, office) {
  const posts = officePosts(office);
  if (!posts.length) return html;
  const terms = new Set(posts.map((g) => termOf(g.category)));
  return html
    .replace(/(<div class="featured-blog-slider">)[\s\S]*?(<\/div>\s*<script type="text\/imkat-inline">)/, (all, open, close) => `${open}${posts.slice(0, 3).map(slide).join('')}${close}`)
    .replace(/<button data-term="([^"]*)">[\s\S]*?<\/button>\s*/g, (button, key) => (key === 'all' || terms.has(key) ? button : ''))
    .replace('<div id="post-results"></div>', `<div id="post-results" data-static="">${posts.map(card).join('')}</div>`);
}
