import fs from 'node:fs';
import path from 'node:path';
import renoPosts from '@/content/extra/reno-posts.json';
import { faqSchema } from '@/lib/seo';

const FRAME_ID = 'reno/reno-adu-construction-contract-checklist';
const FRAME_PATH = '/reno/adu-construction-contract-checklist/';
const POSTS_DIR = path.join(process.cwd(), 'content', 'extra', 'reno-posts');

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function divEnd(html, start) {
  const tag = /<(\/?)div\b[^>]*>/g;
  tag.lastIndex = start;
  let depth = 0;
  for (let m; (m = tag.exec(html)); ) {
    depth += m[1] ? -1 : 1;
    if (!depth) return tag.lastIndex;
  }
  return -1;
}

function buildNav(sections) {
  return (
    '<div class="adu-blog-nav"><ul>' +
    sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.title)}</a></li>`).join('') +
    '</ul></div>'
  );
}

function buildFaqSection(faqItems) {
  if (!faqItems?.length) return '';
  const items = faqItems
    .map(
      (item, i) =>
        `<details class="imk-faq__item" name="imk-faq-0"${i === 0 ? ' open=""' : ''}>` +
        `<summary><span>${esc(item.q)}</span><i aria-hidden="true" class="imk-faq__icon"></i></summary>` +
        `<div class="imk-faq__a"><div class="elementor-widget-text-editor"><p>${item.a}</p></div></div>` +
        `</details>`,
    )
    .join('');
  return (
    `<section class="imk-faq"><div class="imk-faq__inner">` +
    `<div class="imk-faq__head">` +
    `<p class="imk-faq__eyebrow"><span></span>FAQ</p>` +
    `<h2 class="imk-faq__title">Frequently Asked Questions</h2>` +
    `<p class="imk-faq__text">Straight answers for homeowners in Reno, Sparks, and Washoe County.</p>` +
    `<div class="imk-faq__help"><strong>Have a question about your lot?</strong><span>Our team can walk you through local rules and next steps.</span><a class="imk-faq__btn" href="/reno/contact-us/">Talk to an ADU Expert<span aria-hidden="true">→</span></a></div>` +
    `</div>` +
    `<div class="imk-faq__list">${items}</div>` +
    `</div></section>`
  );
}

function replaceRelatedSection(html, postPath) {
  const marker = 'data-id="503a512"';
  const idx = html.indexOf(marker);
  if (idx < 0) {
    console.warn(`lib/renoPosts.js: ${postPath} could not find related-posts container ${marker}`);
    return html;
  }
  const start = html.lastIndexOf('<div', idx);
  const end = divEnd(html, start);
  if (start < 0 || end < 0) return html;
  return (
    html.slice(0, start) +
    '<div class="elementor-element e-con-boxed e-flex e-con e-parent" style="padding:40px 24px">' +
    '<div class="e-con-inner" style="max-width:1100px">' +
    '<h2 style="margin-bottom:16px">More Reno ADU Guides</h2>' +
    '<ul style="display:flex;flex-wrap:wrap;gap:12px 24px;list-style:none;padding:0;margin:0">' +
    '<li><a href="/reno/cities/reno-adu-builder/">Reno ADU Builder</a></li>' +
    '<li><a href="/reno/cities/sparks-adu-builder/">Sparks ADU Builder</a></li>' +
    '<li><a href="/reno/garage-conversion-cost-reno/">Garage Conversion Cost in Reno</a></li>' +
    '<li><a href="/reno/adu-finance/">ADU Financing Options</a></li>' +
    '</ul></div></div>' +
    html.slice(end)
  );
}

function renderPost(post, frameHtml) {
  const bodyHtml = fs.readFileSync(path.join(POSTS_DIR, `${post.id}.html`), 'utf8').trim();
  let html = frameHtml;

  // 1. Category badge
  if (html.includes('<span class="post-badge category">')) {
    html = html.replace(/<span class="post-badge category">[\s\S]*?<\/span>/, `<span class="post-badge category">${esc(post.category || 'Reno ADU Guide')}</span>`);
  } else {
    console.warn(`lib/renoPosts.js: ${post.path} could not find category badge`);
  }

  // 2. Date
  if (/<time>[^<]*<\/time>/.test(html)) {
    html = html.replace(/<time>[^<]*<\/time>/, `<time>${esc(post.date)}</time>`);
  } else {
    console.warn(`lib/renoPosts.js: ${post.path} could not find <time> element`);
  }

  // 3. Heading (H1)
  if (/<h1 class="elementor-heading-title elementor-size-default">[\s\S]*?<\/h1>/.test(html)) {
    html = html.replace(
      /<h1 class="elementor-heading-title elementor-size-default">[\s\S]*?<\/h1>/,
      `<h1 class="elementor-heading-title elementor-size-default">${esc(post.h1 || post.title)}</h1>`,
    );
  } else {
    console.warn(`lib/renoPosts.js: ${post.path} could not find H1 heading`);
  }

  // 4. Featured photo
  const imgMatch = html.match(/data-id="c95e554"[\s\S]*?<img\b[^>]*>/);
  if (imgMatch && post.photo) {
    const newImg = `<img alt="${esc(post.photoAlt || post.title)}" class="attachment-full size-full" height="768" src="${esc(post.photo)}" width="1376"/>`;
    html = html.replace(imgMatch[0], imgMatch[0].replace(/<img\b[^>]*>/, newImg));
  } else if (post.photo) {
    console.warn(`lib/renoPosts.js: ${post.path} could not find featured image widget`);
  }

  // 5. Article wrapper (nav + content sections)
  const wrapMarker = 'class="adu-blog-content-wrapper"';
  const wrapIdx = html.indexOf(wrapMarker);
  if (wrapIdx >= 0) {
    const start = html.lastIndexOf('<div', wrapIdx);
    const end = divEnd(html, start);
    if (start >= 0 && end >= 0) {
      const replacement =
        `<div class="adu-blog-content-wrapper">` +
        buildNav(post.sections || []) +
        `<div class="adu-blog-content">${bodyHtml}</div>` +
        `</div>`;
      html = html.slice(0, start) + replacement + html.slice(end);
    }
  } else {
    console.warn(`lib/renoPosts.js: ${post.path} could not find adu-blog-content-wrapper`);
  }

  // 6. Replace Sacramento-specific related-posts container with Reno links
  html = replaceRelatedSection(html, post.path);

  // 6b. Replace Sacramento CTA copy in the frame (without claiming a Nevada license)
  html = html
    .replaceAll('for Sacramento homeowners.', 'for homeowners in Reno, Sparks, and Washoe County.')
    .replaceAll('Licensed &amp; insured Sacramento ADU builders', 'Design, engineering, permits &amp; construction')
    .replaceAll('Licensed & insured Sacramento ADU builders', 'Design, engineering, permits & construction');

  // 7. FAQ section
  if (/<section class="imk-faq">[\s\S]*?<\/section>/.test(html)) {
    html = html.replace(/<section class="imk-faq">[\s\S]*?<\/section>/, () => buildFaqSection(post.faq));
  } else {
    console.warn(`lib/renoPosts.js: ${post.path} could not find imk-faq section`);
  }

  return html;
}

function articleSchema(post) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.h1 || post.title,
    description: post.description,
    datePublished: post.isoDate,
    image: post.photo,
    author: { '@type': 'Organization', name: 'IMKAT Homes' },
    publisher: { '@type': 'Organization', name: 'IMKAT Homes' },
  });
}

/**
 * Builds the new Nevada/Reno blog articles (task C8, docs/reno-blog.md).
 * Each article stays noindex and out of /sitemap.xml while approved === false.
 */
export function buildRenoPosts(captured) {
  const frame = captured[FRAME_PATH];
  if (!frame) {
    console.warn(`lib/renoPosts.js: frame page ${FRAME_PATH} not found`);
    return {};
  }
  const frameHtml = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', FRAME_ID + '.html'), 'utf8');
  const pages = {};

  for (const post of renoPosts) {
    const htmlFn = () => renderPost(post, frameHtml);
    const schemas = [articleSchema(post)];
    if (post.faq?.length) {
      const f = faqSchema(htmlFn());
      if (f) schemas.push(f);
    }
    pages[post.path] = {
      ...frame,
      id: `extra:${post.path}`,
      title: post.title,
      description: post.description,
      ogImage: post.photo,
      robots: post.approved ? 'index, follow' : 'nofollow, noindex',
      schema: schemas,
      html: htmlFn,
    };
  }

  return pages;
}
