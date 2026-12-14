import fs from 'node:fs';
import path from 'node:path';
import moreCities from '@/content/extra/cities.json';
import cards from '@/public/wp/cards.json';

// City pages that only existed on the old /sacramento/ and /bay-area/ office sites (content/extra/cities.json).
// They use the same design as the other city pages (content/cities/template.html), so a change to that
// template shows up here too. Shared sections come from a city page that already has them ("LIKE").
const LIKE = '/cities/auburn-adu-builder/';
const QUOTE = '#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D';
const ICONS = [
  '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  '<path d="M2 12 8 7l6 5"/><path d="M4 11v9h8v-9"/><path d="M14 12l4-3 4 3v8h-8"/>',
  '<path d="M3 10 12 4l9 6v10H3z"/><path d="M7 20v-7h10v7M7 16h10"/>',
];
const ARROW = '<svg fill="none" height="20" viewBox="0 0 20 20" width="20"><path clip-rule="evenodd" d="M15.4143 5.76188L5.34257 15.8337L4.16406 14.6552L14.2358 4.58337L15.4143 5.76188Z" fill="white" fill-rule="evenodd"></path><path clip-rule="evenodd" d="M5.83594 4.16663H15.8359V14.1666H14.1693V5.83329H5.83594V4.16663Z" fill="white" fill-rule="evenodd"></path></svg>';
const CHECKS = ['250+ ADUs built across California', 'Licensed, bonded & insured, CSLB #1094866', '4.9★ from 100+ Google reviews', 'Design, permits & construction in-house'];
const STATS = [
  ['250+', 'ADUs designed & built'],
  ['4.9★', 'Google rating, 100+ reviews'],
  ['#1094866', 'CSLB licensed, bonded & insured'],
  ['1 team', 'Design, permits & construction'],
];
const RULES_LIST =
  '<ul class="imk-svc-benefits"><li><strong>Plans that meet local code</strong><span>Size, setbacks, height and parking checked before we draw.</span></li>' +
  '<li><strong>Permits handled for you</strong><span>We prepare the drawings and handle the submittals through approval.</span></li></ul>';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const read = (...p) => fs.readFileSync(path.join(process.cwd(), 'content', ...p), 'utf8');

let shared;
function parts(likeId) {
  if (shared) return shared;
  const page = read('wp', 'html', likeId + '.html');
  const cut = (from, to, trim) => {
    const i = page.indexOf(from);
    const j = page.indexOf(to, i);
    return i < 0 || j < 0 ? '' : page.slice(i, j).replace(trim || '', '');
  };
  const wrapEnd = /\s*<\/div>\s*$/; // the section's own inner wrapper
  shared = {
    template: read('cities', 'template.html'),
    root: page.match(/^\s*<div[^>]*>/)[0].replace(/ (post-\d+|imk-city|imk-svc)(?=[ "])/g, '').replace('class="', 'class="imk-svc imk-city '),
    calc: cut('<div class="imk-city-calc">', '</section>', wrapEnd).replace('<div class="imk-city-calc">', '').replace(wrapEnd, ''),
    models: cut('<div class="models-wrapper models-grid city-models">', '</section>', wrapEnd),
    reviews: page.match(/<section[^>]*class="imk-rev"[\s\S]*?<\/section>/)?.[0] || '',
    faq: page.match(/<section[^>]*class="imk-faq"[\s\S]*?<\/section>/)?.[0] || '',
  };
  return shared;
}

const option = ({ title, text }, i) => {
  const garage = /garage/i.test(title);
  const detached = /detached|cottage/i.test(title);
  const [href, label] = garage ? ['/garage-conversion/', 'Learn more →'] : detached ? ['/detached-adu/', 'Learn more →'] : ['/adu-models/', 'See models →'];
  return `<li><span class="imk-svc-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[i % ICONS.length]}</svg></span><h3>${esc(title)}</h3><p>${esc(text)}</p><a class="imk-svc__link" href="${href}">${label}</a></li>`;
};

function projects(county, all) {
  const names = all.filter((c) => c.county === county).map((c) => c.name);
  const local = cards.projects.filter((p) => names.some((n) => p.html.includes(n)));
  const rest = cards.projects.filter((p) => !local.includes(p));
  return `<div class="projects-wrapper">${[...local, ...rest].slice(0, 6).map((p) => p.html).join('')}</div>`;
}

function render(city, likeId) {
  const captured = JSON.parse(read('cities', 'cities.json'));
  const byPath = { ...Object.fromEntries(captured.map((c) => [c.path, c])), ...moreCities };
  const s = parts(likeId);
  const near = city.nearby.filter((p) => byPath[p]);
  const projectPhoto = cards.projects.some((p) => p.html.includes(city.hero));
  const values = {
    QUOTE,
    CITY: esc(city.name),
    COUNTY: esc(city.county),
    REGION: esc(city.region),
    HERO: city.hero,
    INTRO: esc(city.intro),
    TRUSTED: esc(city.trusted),
    REGULATIONS: esc(city.regulations),
    ESTIMATE: esc(city.estimate),
    PROCESS: esc(city.process),
    REASONS: esc(city.reasons),
    CTA: esc(city.cta),
    H_HERO: esc(city.h_hero),
    H_TRUSTED: esc(city.h_trusted),
    H_OPTIONS: esc(city.h_options),
    OPTIONS_LEAD: esc(city.options_lead),
    OPTIONS: city.options.map(option).join(''),
    H_ESTIMATE: esc(city.h_estimate),
    H_RULES: esc(city.h_rules),
    RULES_EXTRA: RULES_LIST,
    H_PROCESS: esc(city.h_process),
    H_REASONS: esc(city.h_reasons),
    H_CTA: esc(city.h_cta),
    HERO_CHECKS: CHECKS.map((x) => `<li>${esc(x)}</li>`).join(''),
    STATS: STATS.map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join(''),
    PROJECTS_TEXT: 'From Sacramento to the Bay Area, every IMKAT project reflects craftsmanship, trust and long-term value.',
    PROJECTS: projects(city.county, Object.values(byPath)),
    MODELS: s.models,
    CALC: s.calc,
    REVIEWS: s.reviews,
    FAQ: s.faq,
    NEARBY: near.map((p) => `<li><a href="${p}">${esc(byPath[p].name)}</a></li>`).join(''),
    // the county tells apart places that share a name (Fairview, Green Valley, Strawberry)
    MAP_Q: encodeURIComponent(`${city.name}, ${city.county} County, CA`),
    MAP_CITY: esc(JSON.stringify({ name: city.name, lat: city.lat, lng: city.lng })),
    MAP_NEAR: esc(JSON.stringify(near.map((p) => ({ name: byPath[p].name, lat: byPath[p].lat, lng: byPath[p].lng, url: p })))),
  };
  let template = s.template;
  // most of these photos show the town, not one of our projects
  // ("heroAlt" for the cities whose picture is a design, not the town)
  if (!projectPhoto) template = template.replace('alt="ADU built by IMKAT Homes near {{CITY}}, CA"', `alt="${esc(city.heroAlt || `${city.name}, CA`)}"`);
  return s.root + template.replace(/\{\{(\w+)\}\}/g, (m, key) => {
    if (!(key in values)) console.warn(`lib/moreCities.js: no value for ${m} in content/cities/template.html`);
    return values[key] ?? '';
  }) + '</div>';
}

export function buildMoreCities(pages) {
  const like = pages[LIKE];
  const faq = like.schema.find((x) => x.includes('FAQPage'));
  return Object.fromEntries(
    Object.entries(moreCities).map(([p, city]) => [p, {
      ...like,
      id: `extra:${p}`,
      title: city.title,
      description: city.description,
      ogImage: city.hero,
      bodyClass: like.bodyClass.replace(/postid-\d+ /, ''),
      schema: [faq, JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HomeAndConstructionBusiness',
        name: 'IMKAT Homes',
        url: 'https://imkatconstruction.com' + p,
        telephone: '+1-916-702-7802',
        areaServed: { '@type': 'City', name: `${city.name}, CA` },
        description: city.description,
      })].filter(Boolean),
      html: () => render(city, like.id),
    }]),
  );
}

/** Adds these cities to the searchable list on /cities/. */
export function listMoreCities(html) {
  const card = ([p, c]) =>
    `<div class="model-city-item adu-cities-dir__card is-extra" data-city="${esc(c.name.toLowerCase())}"><div class="model-city-image"><img alt="${esc(c.name)}" src="${c.hero}" loading="lazy"/></div><div class="model-city-meta"><div class="model-city-title-wrapper"><h3 class="model-city-title">${esc(c.name)}, CA</h3><div class="model-city-link-wrapper"><a aria-label="${esc(c.name)}" href="${p}">${ARROW}</a></div></div></div></div>`;
  const missing = Object.entries(moreCities).filter(([p]) => !html.includes(`href="${p}"`));
  return html
    .replace(/<\/div>\s*<div class="adu-cities-dir__morewrap">/, (end) => missing.map(card).join('') + end)
    .replace(/Show (\d+) more/g, (_, n) => `Show ${Number(n) + missing.length} more`);
}
