import { fillReviews } from '@/lib/reviews';
import fs from 'node:fs';
import path from 'node:path';
import { officeSites } from '@/lib/franchises.mjs';
import captures from '@/content/local/pages/index.json';
import { listMoreCities } from '@/lib/moreCities';
import { faqSchema } from '@/lib/seo';
import { withEvents } from '@/lib/events';
import mainCopy from '@/content/extra/main-copy.json';
import cards from '@/public/wp/cards.json';
import { getSite, SITE_URL } from '@/lib/data/sites';
import { phoneDigits, phonePatterns, storedMainPhone, withMainPhone } from '@/lib/text/phone';
import { isTakenOff } from '@/lib/takenOff.mjs';
import { arizonaCopy } from '@/lib/text/arizona.mjs';
import { officeBlogList } from '@/lib/officeBlog';

// Local office sites (/walnut-creek/, /san-jose/, /sacramento/, /bay-area/, and any other file in content/franchises/).
// A page copied from the live office site (tools/capture_office.py, listed in content/local/pages/index.json) is drawn
// from that copy, as it is on live. The others still render the main site's layout with local copy from
// content/franchises/<site>.json, until they are copied too (HANDOFF F2).
// If a main-page line changes, the build warns so the local JSON can be updated too.
//
// "text" maps a main-page line to the local one. An empty value removes the line (the local page has fewer
// list rows, or says in one line what the main page splits over several), and a list gives one value per
// occurrence, for a line the main page repeats.
// The main number in an office's texts follows content/settings/sites.json; the office's own number (phone, tel) does not.
const SITES = officeSites.map((s) => ({ ...withMainPhone(s), phone: s.phone, tel: s.tel }));

const read = (id) => fillReviews(withEvents(id, withMainPhone(fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', id + '.html'), 'utf8'))));
const GONE = '<!--gone-->';
const ENTITIES = { amp: '&', nbsp: ' ', quot: '"', '#39': "'", '#x27': "'", lt: '<', gt: '>' };
const plain = (s) => s.replace(/&(#?\w+);/g, (all, e) => ENTITIES[e] ?? (/^#x/i.test(e) ? String.fromCodePoint(parseInt(e.slice(2), 16)) : e[0] === '#' ? String.fromCodePoint(Number(e.slice(1))) : all)).replace(/\s+/g, ' ').trim();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Replace the main site's phone number (content/settings/sites.json) in text and tel: links with the local site's
// number, and the example number in form fields with it too.
const MAIN_PHONE = getSite('main').phone;
const FROM = phonePatterns(MAIN_PHONE, { loose: true });
// written in the stored pages with the main number's area code
const EXAMPLE = new RegExp(`\\(${storedMainPhone.slice(0, 3)}\\)\\s*555-7890`, 'g');
function replacePhone(html, site) {
  const dashed = `${site.tel.slice(0, 3)}-${site.tel.slice(3, 6)}-${site.tel.slice(6)}`;
  const out = html
    .replace(FROM.tel, `tel:${site.tel}`)
    .replace(FROM.display, site.phone)
    .replace(FROM.dashed, dashed)
    .replace(EXAMPLE, site.phone);
  // an office in Arizona (Phoenix): the main email swapped for the office's, and the shared pieces' California-only words
  if (site.state !== 'AZ') return out;
  return arizonaCopy(site.email ? out.split('contact@imkatconstruction.com').join(site.email) : out);
}

// Keep links inside /<site>/ when that page is built; otherwise link to the main page.
function rewriteLinks(html, siteKey, localPaths) {
  const prefix = `/${siteKey}`;
  return html.replace(/href="(\/[^"#?]*)/g, (all, q) => {
    if (q.startsWith(`${prefix}/`) || q === prefix) return all;
    const norm = q.endsWith('/') ? q : `${q}/`;
    // "renamed": pages whose local address ends differently (/san-jose/pool-house-adu-builder-san-jose/)
    const candidate = localPaths.renamed?.[siteKey]?.[norm] || `${prefix}${norm}`;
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

// The city lists on the tiny home page, grouped by county
function replaceRegions(html, regions) {
  const item = (c) => `<li>${c.href ? `<a href="${esc(c.href)}">${esc(c.name)}</a>` : `<span>${esc(c.name)}</span>`}</li>`;
  const list = regions.map((r) => `<div class="imk-region"><h3>${esc(r.title)}</h3><ul>${r.cities.map(item).join('')}</ul></div>`).join('');
  return html.replace(/(<div class="imk-regions"[^>]*>)(?:<div class="imk-region">[\s\S]*?<\/ul><\/div>\s*)+/, (_, open) => open + list);
}

// The city directory: the main site's own cards (photo and link), limited to this site's cities
const FIRST_CARDS = 12;
const citySlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function replaceCityCards(html, cities) {
  const all = {};
  const re = /<div class="model-city-item adu-cities-dir__card(?: is-extra)?" data-city="[^"]*">[\s\S]*?(?=<div class="model-city-item|<\/div>\s*<div class="adu-cities-dir__morewrap">)/g;
  // by page address: the names are written in more than one way
  for (const card of html.match(re) || []) {
    const slug = card.match(/href="\/cities\/([^"/]+?)(?:-adu-builder)?\/"/)?.[1];
    if (slug) all[slug] = card;
  }
  const found = cities.filter((c) => all[citySlug(c.name)]);
  // no "Show 1 more" button for a card or two
  const first = found.length <= FIRST_CARDS + 3 ? found.length : FIRST_CARDS;
  const cards = found
    .map((c, i) => {
      const card = all[citySlug(c.name)]
        .replace(/adu-cities-dir__card(?: is-extra)?"/, `adu-cities-dir__card${i < first ? '' : ' is-extra'}"`)
        .replace(/<div class="model-city-description">[\s\S]*?<\/div>/, '');
      if (!c.text) return card;
      return card.replace(/<\/div>\s*<\/div>\s*$/, `<div class="model-city-description"><p>${esc(c.text)}</p></div></div></div>`);
    });
  const more = cards.length - first;
  const start = html.search(/<div class="model-city-item/);
  const end = html.search(/<\/div>\s*<div class="adu-cities-dir__morewrap">/);
  if (start < 0 || end < start) return html;
  const out = html.slice(0, start) + cards.join('') + html.slice(end);
  return more > 0
    ? out.replace(/Show \d+ more/g, `Show ${more} more`)
    : out.replace(/<div class="adu-cities-dir__morewrap">[\s\S]*?<\/div>/, '');
}

// The home page counters in app.js count up to the main site's numbers. Where this site has its own
// number, a hidden element in front takes the animation and the local number stays as written.
const COUNTERS = { '5c74908f': '$2,500', '232fd224': '+25–35%', '5f1d27ca': '1,200' };
function keepLocalNumbers(html, text) {
  return Object.entries(COUNTERS).reduce(
    (out, [id, mainValue]) =>
      text[mainValue] ? out.replace(new RegExp(`<div[^>]*data-id="${id}"[^>]*>`), (open) => `${open}<span class="elementor-heading-title" aria-hidden="true" style="display:none!important"></span>`) : out,
    html,
  );
}

// The detached ADU pages show detached homes only: attached projects go, others from the projects page take their place
const isAttached = (card) => /class="project-title">\s*Attached ADU/.test(card);
function detachedProjects(html) {
  const out = html.replace(/<div class="project-item">(?:(?!<div class="project-item">)[\s\S])*?(?=\s*<div class="project-item">)/g, (card) => (isAttached(card) ? '<!--card-->' : card));
  const spare = cards.projects.filter((c) => !isTakenOff(c.href) && !isAttached(c.html) && !html.includes(`href="${c.href}"`)).map((c) => c.html);
  return out
    .replace(/<!--card-->/g, () => spare.shift() || '')
    // the phone list is a short version of the same projects
    .replace(/<div class="project-item-mg">(?:(?!<div class="project-item-mg">)[\s\S])*?(?=\s*<div class="project-item-mg">)/g, (card) => (/href="[^"]*">Attached ADU</.test(card) ? '' : card));
}

// "Our Journey So Far" is a text timeline on About Us (owner, 2026-12-21: tools/about_story.py); these offices' pages are the
// client's design and keep the milestone pictures until he asks for the timeline there too (then remove this and the file)
const PICTURE_STORY = new Set(['sacramento', 'san-jose', 'walnut-creek']);
const pictureStory = () => fs.readFileSync(path.join(process.cwd(), 'content', 'local', 'about-story.html'), 'utf8').trimEnd();

// Links into a live office sub-site: our office page where we have one, else the same page of the main site
// (cities as in redirects.mjs: three renamed ones, and the city list for a city without a page here).
// Used for pages copied from an office site (here, and the office-site cities in lib/content.js).
export function officeLinks(body, siteKey, localPaths = new Set(localSitePaths())) {
  return body.replace(new RegExp(`href="https://(?:www\\.)?imkatconstruction\\.com/${siteKey}(/[^"]*)"`, 'g'), (all, rest) => {
    if (localPaths.has(`/${siteKey}${rest.split(/[?#]/)[0]}`)) return `href="/${siteKey}${rest}"`;
    const city = rest.match(/^\/cities\/([^/]+)\/$/)?.[1];
    if (!city) return `href="${rest}"`;
    const renamed = city.match(/^(fremont|rocklin|saratoga)-adu-builder$/)?.[1];
    return `href="${renamed ? `/cities/${renamed}/` : cityPaths().has(rest) ? rest : '/cities/'}"`;
  });
}

function renderLocalPage(p, site, spec, main, localPaths) {
  if (captures[p]) {
    // the page as it is on the live office site: its own body, with our addresses for its links
    const body = withMainPhone(fs.readFileSync(path.join(process.cwd(), captures[p].file), 'utf8'));
    const own = officeLinks(body, site.site, localPaths);
    // each office site shows its own phone number (live swaps numbers in with a call-tracking script; we load none)
    return rewriteLinks(replacePhone(fillReviews(withEvents(main.id, own)), site), site.site, localPaths);
  }
  const text = spec.text || {};
  const used = new Set();
  // pages built elsewhere (the thank-you pages of lib/landingPages.js) bring their own html
  let html = typeof main.html === 'function' ? main.html() : read(main.id);
  if (spec.cityCards) html = replaceCityCards(listMoreCities(html), spec.cityCards);
  if (spec.regions) html = replaceRegions(html, spec.regions);
  if (main.id === 'detached-adu') html = detachedProjects(html);
  if (main.id === 'about-us' && PICTURE_STORY.has(site.site)) html = html.replace(/<section\b[^>]*class="imk-story"[\s\S]*?<\/section>/, () => pictureStory());
  html = keepLocalNumbers(html, text);
  const seen = {};

  // Swap text tokens using the same logic as lib/renoServices.js
  html = html
    .split(/(<(?:script|style|svg)\b[\s\S]*?<\/(?:script|style|svg)>|<[^>]+>)/)
    .map((part, i) => {
      if (i % 2 || !part.trim()) return part;
      const key = plain(part);
      if (!(key in text)) return part;
      used.add(key);
      seen[key] = (seen[key] ?? -1) + 1;
      const value = Array.isArray(text[key]) ? text[key][Math.min(seen[key], text[key].length - 1)] : text[key];
      if (!value) return GONE;
      return part.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => a + esc(value) + b);
    })
    .join('')
    // a list row or paragraph whose whole text was removed goes too
    .replace(/<(li|p|h[1-6])\b[^>]*>(?:(?!<\/?\1\b)[\s\S])*?<\/\1>/g, (el) => (el.includes(GONE) && !plain(el.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, '')) ? '' : el))
    .replaceAll(GONE, '');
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

  // the contact page's office link
  if (site.directions) html = html.replace('https://maps.app.goo.gl/EvdXKxWhb5DCmRu88', esc(site.directions));
  // an office with articles of its own: its blog page lists them
  if (spec.mainPath === '/blog/') html = officeBlogList(html, site.site);
  html = replacePhone(html, site);
  html = rewriteLinks(html, site.site, localPaths);
  return html;
}

// every city page of the main site
let cityPathSet;
const cityPaths = () =>
  (cityPathSet ??= new Set(
    ['content/wp/pages.json', 'content/extra/cities.json'].flatMap((f) => Object.keys(JSON.parse(fs.readFileSync(path.join(process.cwd(), f), 'utf8')))).filter((p) => /^\/cities\/[^/]+\/$/.test(p)),
  ));
// A copied page uses the main page's styles, except the main page's own Elementor CSS: the office page's own replaces it
function ownCss(main, copy) {
  const mainId = main.bodyClass?.match(/\bpage-id-(\d+)/)?.[1];
  const css = (main.css || []).filter((u) => !mainId || !new RegExp(`elementor-css-post-${mainId}-css\\.css$`).test(u));
  return copy.css ? [...css, copy.css] : css;
}
function buildBusinessSchema(site, pagePath) {
  const obj = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE_URL}/${site.site}/#business`,
    name: `IMKAT Homes, ${site.name}`,
    url: `${SITE_URL}${pagePath}`,
    telephone: `+1-${site.tel.slice(0, 3)}-${site.tel.slice(3, 6)}-${site.tel.slice(6)}`,
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
  };
  if (site.address) {
    obj.address = { '@type': 'PostalAddress', ...site.address };
  }
  return JSON.stringify(obj);
}

// Every office-site page, and the ones whose local address ends differently from the main page's
let localPathSet;
function localPaths() {
  if (localPathSet) return localPathSet;
  localPathSet = new Set(SITES.flatMap((site) => Object.keys(site.pages)));
  localPathSet.renamed = Object.fromEntries(
    SITES.map((site) => [site.site, Object.fromEntries(Object.entries(site.pages).filter(([p, spec]) => p !== `/${site.site}${spec.mainPath}`).map(([p, spec]) => [spec.mainPath, p]))]),
  );
  return localPathSet;
}

/**
 * An office site's home page (components/templates/OfficeHomeTemplate.tsx, lib/data/officeHomes.ts): its entry, and its
 * phone number and links for the main home page's sections.
 */
export function officeHome(p) {
  if (captures[p]) return undefined; // copied from live: drawn as a captured page
  const site = SITES.find((s) => p === `/${s.site}/` && s.pages[p]);
  if (!site) return undefined;
  const spec = site.pages[p];
  if (spec.mainPath !== '/') throw new Error(`content/franchises/${site.site}.json: ${p} must be drawn from the main home page ("mainPath": "/")`);
  return {
    key: site.site,
    county: site.county,
    spec,
    /** Phone number and links of a piece of HTML, as on the rest of the page */
    localize: (html) => rewriteLinks(replacePhone(html, site), site.site, localPaths()),
  };
}

export function buildLocalSites(captured, mainShell) {

  const parts = {};
  const popups = {};
  const pages = {};

  for (const site of SITES) {
    const key = site.site;
    // every part and popup of the main site: the office's city pages (lib/regions.mjs) use them too
    const neededParts = new Set(Object.keys(mainShell.parts));
    const neededPopups = new Set(Object.keys(mainShell.popups));

    for (const [p, spec] of Object.entries(site.pages)) {
      const main = captured[spec.mainPath];
      if (!main) {
        console.warn(`lib/localSites.js: main page "${spec.mainPath}" not found for ${p}`);
        continue;
      }
      if (main.header) neededParts.add(main.header);
      if (main.footer) neededParts.add(main.footer);
      for (const pop of main.popups || []) neededPopups.add(pop);

      const renderHtml = () => renderLocalPage(p, site, spec, main, localPaths());
      const copy = captures[p];
      // the home page is drawn by components/templates/OfficeHomeTemplate.tsx: only its questions are needed here
      const home = p === `/${key}/` && !copy;
      const schema = [buildBusinessSchema(site, p)];
      if (spec.faq?.length) {
        schema.push(faqSchema(home ? officeHome(p).localize(buildFaqSection(spec.faqHead, spec.faq)) : renderHtml()));
      }

      pages[p] = {
        ...main,
        ...(copy ? { css: ownCss(main, copy), bodyClass: main.bodyClass?.replace(/\bpage-id-\d+/, `page-id-${copy.wpPageId}`).replace(/\belementor-page-\d+/, `elementor-page-${copy.wpPageId}`) } : {}),
        ...(p.endsWith('/detached-adu/') ? { bodyClass: main.bodyClass.replace(' imk-live-photos', '') } : {}), // the offices keep the client's photos
        id: `extra:${p}`,
        site: key,
        title: spec.title,
        description: spec.description,
        ...(spec.ogImage ? { ogImage: spec.ogImage } : {}),
        robots: spec.robots || main.robots,
        header: `${key}:${main.header}`,
        footer: `${key}:${main.footer}`,
        popups: (main.popups || []).map((id) => `${key}:${id}`),
        schema,
        ...(home ? { template: { type: 'officeHome', path: p } } : { html: renderHtml }),
      };
    }

    for (const partId of neededParts) {
      if (mainShell.parts[partId]) {
        parts[`${key}:${partId}`] = rewriteLinks(replacePhone(mainShell.parts[partId], site), key, localPaths());
      }
    }
    for (const popId of neededPopups) {
      if (mainShell.popups[popId]) {
        popups[`${key}:${popId}`] = rewriteLinks(replacePhone(mainShell.popups[popId], site), key, localPaths());
      }
    }
  }

  return { pages, parts, popups };
}

// Main-site pages whose WordPress text is replaced (content/extra/main-copy.json, same format as a local page)
export function buildMainCopies(captured) {
  const site = { site: '', phone: MAIN_PHONE.display, tel: phoneDigits(MAIN_PHONE) };
  return Object.fromEntries(
    Object.entries(withMainPhone(mainCopy)).map(([p, spec]) => {
      const main = captured[spec.mainPath];
      const html = () => renderLocalPage(p, site, spec, main, new Set());
      const schema = main.schema.filter((s) => !s.includes('FAQPage')).map((s) => s.replaceAll(JSON.stringify(main.title), JSON.stringify(spec.title)).replaceAll(JSON.stringify(main.description), JSON.stringify(spec.description)));
      return [p, { ...main, id: `extra:${p}`, title: spec.title, description: spec.description, ogImage: spec.ogImage || main.ogImage, schema: [...schema, faqSchema(html())], html }];
    }),
  );
}

/** The office site an address of the live WordPress site belongs to (https://imkatconstruction.com/bay-area/… -> "bay-area") */
const OFFICE_URL = new RegExp(`imkatconstruction\\.com/(${SITES.map((s) => s.site).join('|')})/`);
export const officeOf = (url) => url.match(OFFICE_URL)?.[1];

export const localSitePaths = () => SITES.flatMap((s) => Object.keys(s.pages));

/** An office site's phone number and links for a piece of HTML (the office's city pages, lib/regions.mjs) */
export function officeLocalizer(key) {
  // the Reno site has no franchise file: its number from content/settings/sites.json (the Lake Tahoe towns it serves)
  const reno = key === 'reno' && getSite('reno');
  const site = SITES.find((s) => s.site === key) || (reno && { site: 'reno', name: 'Reno', phone: reno.phone.display, tel: phoneDigits(reno.phone) });
  if (!site) return undefined;
  return { site, localize: (html) => rewriteLinks(replacePhone(html, site), site.site, localPaths()) };
}
