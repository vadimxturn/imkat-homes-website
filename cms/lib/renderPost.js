import 'server-only';
import { convertLexicalToHTML } from '@payloadcms/richtext-lexical/html';
import { postTemplate, getLatestPosts, SITE_PREFIX } from './cms.js';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const CAT_LABEL = { cost: 'Cost', design: 'Design', featured: 'Featured', guide: 'Guide', uncategorized: 'Uncategorized' };

export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Los_Angeles' });

export function imageOf(f) {
  if (!f) return { url: '', alt: '' };
  const up = f.image && typeof f.image === 'object' ? f.image : null;
  return { url: (up && up.url) || f.url || '', alt: f.alt || (up && up.alt) || '' };
}

function blockHtml(b) {
  if (b.blockType === 'text') return b.body ? convertLexicalToHTML({ data: b.body, disableContainer: true }) : '';
  if (b.blockType === 'image') {
    const { url, alt } = imageOf(b);
    return url ? `<p><img class="alignnone size-full" src="${esc(url)}" alt="${esc(alt)}" loading="lazy" decoding="async"/></p>` : '';
  }
  if (b.blockType === 'html') return b.html || '';
  return '';
}

// Same markup the WordPress [adu_blog_content] shortcode produced: table of contents + sections
export function bodyHtml(post) {
  const secs = post.sections || [];
  const nav = secs.map((s, i) => `<li><a href="#section-${i}">${esc(s.title)}</a></li>`).join('');
  const content = secs
    .map(
      (s, i) =>
        `<section class="adu-blog-section" id="section-${i}"><h2 class="blog-section-title">${esc(s.title)}</h2>` +
        `<div class="section-text">${(s.content || []).map(blockHtml).join('')}</div></section>`
    )
    .join('');
  return `<div class="adu-blog-content-wrapper"><div class="adu-blog-nav"><ul>${nav}</ul></div><div class="adu-blog-content">${content}</div></div>`;
}

const LINK_ICON = '<svg fill="none" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg"><path d="M2.94628 12.3744L12.1218 3.19878M12.3744 8.83881L12.3744 2.94625L6.48182 2.94628" stroke="#0F0F0F"></path></svg>';
const CAL_ICON = '<svg fill="none" height="20" viewBox="0 0 20 20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M9.16602 11.6667H13.3327M6.66602 11.6667H6.6735M10.8327 15.0001H6.66602M13.3327 15.0001H13.3252" stroke="#0F0F0F" stroke-linecap="square" stroke-width="1.25"></path><path d="M13.75 1.66675V5.00008M6.25 1.66675V5.00008" stroke="#0F0F0F" stroke-linecap="square" stroke-width="1.25"></path><path d="M17.5 3.33325H2.5V18.3333H17.5V3.33325Z" stroke="#0F0F0F" stroke-linecap="square" stroke-width="1.25"></path><path d="M2.5 8.33325H17.5" stroke="#0F0F0F" stroke-linecap="square" stroke-width="1.25"></path></svg>';

// Blog card, identical to the theme's post loop markup (blog page + "more articles")
export function cardHtml(post, site) {
  const { url, alt } = imageOf(post.featuredImage);
  return (
    `<article><a href="${SITE_PREFIX[site]}/${esc(post.slug)}/"><div class="post-image">` +
    (url ? `<img class="attachment-large size-large wp-post-image" src="${esc(url)}" alt="${esc(alt)}" loading="lazy" decoding="async"/>` : '') +
    `<div class="post-category-badge"><div class="post-categories"><span class="post-category">${CAT_LABEL[post.category] || 'Uncategorized'}</span></div></div></div>` +
    `<div class="post-body-wrapper"><div class="post-title-wrapper"><h3>${esc(post.title)}</h3><div class="link-icon">${LINK_ICON}</div></div>` +
    `<div class="post-publish-date">${CAL_ICON}<p>${fmtDate(post.publishedAt)}</p></div><div class="post-excerpt-wrapper"><p></p></div></div></a></article>`
  );
}

export async function renderPost(post) {
  const site = post.site;
  const tpl = postTemplate(site);
  const { url, alt } = imageOf(post.featuredImage);
  const related = (await getLatestPosts(site, 4)).filter((p) => p.slug !== post.slug).slice(0, 3);
  const featured = url
    ? `<img class="attachment-full size-full" src="${esc(url)}" alt="${esc(alt)}" fetchpriority="high" loading="eager" decoding="async"/>`
    : '';
  const html = tpl.html
    .replace('{{CMS_CATEGORY}}', esc(post.category || 'uncategorized'))
    .replace('{{CMS_BADGE}}', CAT_LABEL[post.category] || 'Uncategorized')
    .replace('{{CMS_DATE}}', fmtDate(post.publishedAt))
    .replace('{{CMS_TITLE}}', esc(post.title))
    .replace('{{CMS_FEATURED}}', featured)
    .replace('{{CMS_BODY}}', () => bodyHtml(post))
    .replace('{{CMS_RELATED}}', () => related.map((p) => cardHtml(p, site)).join(''));
  return { tpl, html };
}

export function postMetadata(post) {
  const prefix = SITE_PREFIX[post.site];
  const p = `${prefix}/${post.slug}/`;
  const seo = post.seo || {};
  const img = seo.ogImage || imageOf(post.featuredImage).url;
  const title = seo.metaTitle || post.title;
  return {
    title: { absolute: title },
    description: seo.metaDescription || undefined,
    alternates: { canonical: p },
    robots: seo.noindex ? { index: false, follow: true } : undefined,
    openGraph: { title, description: seo.metaDescription || undefined, url: p, images: img ? [img] : [], type: 'article' },
  };
}

export function postSchema(post, siteUrl) {
  const seo = post.seo || {};
  if (Array.isArray(seo.schema) && seo.schema.length) return seo.schema.map((s) => (typeof s === 'string' ? s : JSON.stringify(s)));
  const url = `${siteUrl}${SITE_PREFIX[post.site]}/${post.slug}/`;
  return [
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: seo.metaTitle || post.title,
      description: seo.metaDescription || undefined,
      image: imageOf(post.featuredImage).url || undefined,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      articleSection: CAT_LABEL[post.category],
      mainEntityOfPage: url,
      publisher: { '@type': 'Organization', name: 'IMKAT Homes', url: siteUrl },
    }),
  ];
}
