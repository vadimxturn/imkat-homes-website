import fs from 'node:fs';
import path from 'node:path';
import walnutCreek from '@/content/local/walnut-creek.json';
import sanJose from '@/content/local/san-jose.json';
import sacramento from '@/content/local/sacramento.json';
import { faqSchema } from '@/lib/seo';

// Local office sites (/walnut-creek/, /san-jose/, /sacramento/).
// Each page renders the main site's current layout with local copy from content/local/<site>.json.
// If a main-page line changes, the build warns so the local JSON can be updated too.
const SITES = [walnutCreek, sanJose, sacramento];
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://imkatconstruction.com';

const read = (id) => fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', id + '.html'), 'utf8');
const ENTITIES = { amp: '&', nbsp: ' ', quot: '"', '#39': "'", '#x27': "'", lt: '<', gt: '>' };
const plain = (s) => s.replace(/&(#?\w+);/g, (all, e) => ENTITIES[e] ?? all).replace(/\s+/g, ' ').trim();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Replace phone numbers in text and tel: links with the local site's number.
function replacePhone(html, site) {
  const dashed = `${site.tel.slice(0, 3)}-${site.tel.slice(3, 6)}-${site.tel.slice(6)}`;
  return html
    .replace(/tel:\+?1?[-.\s]?916[-.\s]?702[-.\s]?7802/gi, `tel:${site.tel}`)
    .replace(/\(916\)\s*702-7802/g, site.phone)
    .replace(/916-702-7802/g, dashed)
    .replace(/\(916\)\s*555-7890/g, site.phone);
}

// Keep links inside /<site>/ when that page is built; otherwise link to the main page.
function rewriteLinks(html, siteKey, localPaths) {
  const prefix = `/${siteKey}`;
  return html.replace(/href="(\/[^"#?]*)/g, (all, q) => {
    if (q.startsWith(`${prefix}/`) || q === prefix) return all;
    const norm = q.endsWith('/') ? q : `${q}/`;
    const candidate = `${prefix}${norm}`;
    if (localPaths.has(candidate)) return `href="${candidate}`;
    return all;
  });
}

function buildOfferBlock(offer) {
  if (!offer) return '';
  return (
    `<section class="imk-svc-cta" aria-label="${esc(offer.eyebrow || 'Offer')}">` +
    `<div class="imk-svc-cta__box">` +
    `<div>` +
    (offer.eyebrow ? `<p class="imk-eyebrow">${esc(offer.eyebrow)}</p>` : '') +
    `<h2 class="imk-svc-cta__title">${esc(offer.title)}</h2>` +
    `<p>${esc(offer.text)}</p>` +
    `</div>` +
    `<div class="imk-svc__ctas">` +
    `<a class="imk-svc__btn imk-svc__btn--light" href="#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D">${esc(offer.cta)}</a>` +
    `</div>` +
    `</div>` +
    `</section>`
  );
}

function buildFaqSection(faqHead, faqItems) {
  if (!faqItems?.length) return '';
  const items = faqItems
    .map(
      (item, i) =>
        `<details class="imk-faq__item" name="imk-faq-0"${i === 0 ? ' open=""' : ''}>` +
        `<summary><span>${esc(item.q)}</span><i aria-hidden="true" class="imk-faq__icon"></i></summary>` +
        `<div class="imk-faq__a">${item.a}</div>` +
        `</details>`,
    )
    .join('');
  return (
    `<section class="imk-faq"><div class="imk-faq__inner">` +
    `<div class="imk-faq__head">` +
    `<p class="imk-faq__eyebrow"><span></span>FAQ</p>` +
    `<h2 class="imk-faq__title">${esc(faqHead.title)}</h2>` +
    `<p class="imk-faq__text">${esc(faqHead.text)}</p>` +
    `<div class="imk-faq__help"><strong>Didn’t find your answer?</strong><span>Our team is happy to walk you through it.</span><a class="imk-faq__btn" href="/contact-us/">Talk to an ADU Expert<span aria-hidden="true">→</span></a></div>` +
    `</div>` +
    `<div class="imk-faq__list">${items}</div>` +
    `</div></section>`
  );
}

function replaceAreas(html, areasHead, cities) {
  if (!cities?.length) return html;
  let out = html;
  if (areasHead?.title) {
    out = out.replace(/(<h2 class="imk-areas__title"[^>]*>)[\s\S]*?(<\/h2>)/, (_, a, b) => `${a}${esc(areasHead.title)}${b}`);
  }
  if (areasHead?.text) {
    out = out.replace(/(<p class="imk-areas__text"[^>]*>)[\s\S]*?(<\/p>)/, (_, a, b) => `${a}${esc(areasHead.text)}${b}`);
  }
  out = out.replace(/(<span class="imk-areas__count"><b>)\d+(<\/b>)/, `$1${cities.length}$2`);
  const chips = cities
    .map((c) =>
      c.href
        ? `<li><a class="imk-areas__chip" href="${esc(c.href)}">${esc(c.name)}<span aria-hidden="true">→</span></a></li>`
        : `<li><span class="imk-areas__chip">${esc(c.name)}</span></li>`,
    )
    .join('');
  return out.replace(/(<ul class="imk-areas__grid">)[\s\S]*?(<\/ul>)/, `$1${chips}$2`);
}

function renderLocalPage(p, site, spec, main, localPaths) {
  const text = spec.text || {};
  const used = new Set();
  let html = read(main.id);

  // Swap text tokens using the same logic as lib/renoServices.js
  html = html
    .split(/(<(?:script|style|svg)\b[\s\S]*?<\/(?:script|style|svg)>|<[^>]+>)/)
    .map((part, i) => {
      if (i % 2 || !part.trim()) return part;
      const key = plain(part);
      if (!(key in text)) return part;
      used.add(key);
      return part.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => a + esc(text[key]) + b);
    })
    .join('');
  for (const key of Object.keys(text)) {
    if (!used.has(key)) console.warn(`lib/localSites.js: ${p} no longer contains "${key.slice(0, 70)}"`);
  }

  // Insert local offer block before the ADU MODELS section
  if (spec.offer) {
    const marker = '<div class="elementor-element elementor-element-707f826 ';
    const altIdx = html.indexOf('data-id="7bbac2a"');
    let insertAt = html.indexOf(marker);
    if (insertAt < 0 && altIdx > 0) {
      // Walk back to the parent container opening tag of the ADU MODELS heading
      const parentIdx = html.lastIndexOf('e-parent', altIdx);
      if (parentIdx > 0) insertAt = html.lastIndexOf('<div ', parentIdx);
    }
    if (insertAt > 0) {
      html = html.slice(0, insertAt) + buildOfferBlock(spec.offer) + html.slice(insertAt);
    } else {
      console.warn(`lib/localSites.js: ${p} could not find ADU MODELS anchor for offer block`);
    }
  }

  // Replace Areas We Serve with the local site's cities
  if (spec.cities) {
    html = replaceAreas(html, spec.areasHead, spec.cities);
  }

  // Replace FAQ section with the local FAQ (supports both imk-faq and Elementor e-n-accordion)
  if (spec.faq?.length) {
    if (html.includes('<section class="imk-faq">')) {
      const faqHtml = buildFaqSection(spec.faqHead || { title: 'Frequently Asked Questions About ADUs', text: '' }, spec.faq);
      html = html.replace(/<section class="imk-faq">[\s\S]*?<\/section>/, () => faqHtml);
    } else if (html.includes('class="e-n-accordion"')) {
      const items = spec.faq
        .map(
          (item, i) =>
            `<details class="imk-faq__item" name="imk-faq-0"${i === 0 ? ' open=""' : ''}>` +
            `<summary><span>${esc(item.q)}</span><i aria-hidden="true" class="imk-faq__icon"></i></summary>` +
            `<div class="imk-faq__a">${item.a}</div>` +
            `</details>`,
        )
        .join('');
      const accRe = /<div\b[^>]*class="e-n-accordion"[^>]*>[\s\S]*<\/details>/;
      html = html.replace(accRe, () => `<div class="imk-faq__list">${items}`);
    }
  }

  // Default cost calculator county
  if (site.county) {
    html = html.replace(/(<select[^>]*data-county[^>]*>)([\s\S]*?)(<\/select>)/g, (_, open, options, close) =>
      open +
      options
        .replace(/ selected(="[^"]*")?/g, '')
        .replace(new RegExp(`<option([^>]*>\\s*${site.county.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`), '<option selected=""$1') +
      close,
    );
  }

  html = replacePhone(html, site);
  html = rewriteLinks(html, site.site, localPaths);
  return html;
}

function buildBusinessSchema(site, pagePath) {
  const obj = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE_URL}/${site.site}/#business`,
    name: `IMKAT Homes — ${site.name}`,
    url: `${SITE_URL}${pagePath}`,
    telephone: `+1-${site.tel.slice(0, 3)}-${site.tel.slice(3, 6)}-${site.tel.slice(6)}`,
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
  };
  if (site.address) {
    obj.address = { '@type': 'PostalAddress', ...site.address };
  }
  return JSON.stringify(obj);
}

export function buildLocalSites(captured, mainShell) {
  const localPaths = new Set();
  for (const site of SITES) {
    for (const p of Object.keys(site.pages)) localPaths.add(p);
  }

  const parts = {};
  const popups = {};
  const pages = {};

  for (const site of SITES) {
    const key = site.site;
    const neededParts = new Set();
    const neededPopups = new Set();

    for (const [p, spec] of Object.entries(site.pages)) {
      const main = captured[spec.mainPath];
      if (!main) {
        console.warn(`lib/localSites.js: main page "${spec.mainPath}" not found for ${p}`);
        continue;
      }
      if (main.header) neededParts.add(main.header);
      if (main.footer) neededParts.add(main.footer);
      for (const pop of main.popups || []) neededPopups.add(pop);

      const renderHtml = () => renderLocalPage(p, site, spec, main, localPaths);
      const rendered = renderHtml();
      const schema = [buildBusinessSchema(site, p)];
      if (spec.faq?.length) {
        schema.push(faqSchema(rendered));
      }

      pages[p] = {
        ...main,
        id: `extra:${p}`,
        site: key,
        title: spec.title,
        description: spec.description,
        robots: spec.robots || main.robots,
        header: `${key}:${main.header}`,
        footer: `${key}:${main.footer}`,
        popups: (main.popups || []).map((id) => `${key}:${id}`),
        schema,
        html: renderHtml,
      };
    }

    for (const partId of neededParts) {
      if (mainShell.parts[partId]) {
        parts[`${key}:${partId}`] = rewriteLinks(replacePhone(mainShell.parts[partId], site), key, localPaths);
      }
    }
    for (const popId of neededPopups) {
      if (mainShell.popups[popId]) {
        popups[`${key}:${popId}`] = rewriteLinks(replacePhone(mainShell.popups[popId], site), key, localPaths);
      }
    }
  }

  return { pages, parts, popups };
}

export const localSitePaths = () => SITES.flatMap((s) => Object.keys(s.pages));
