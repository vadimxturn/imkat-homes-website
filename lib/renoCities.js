import fs from 'node:fs';
import path from 'node:path';
import cities from '@/content/extra/reno-cities.json';
import cards from '@/public/wp/reno/cards.json';

// The Nevada city pages (/reno/cities/<slug>/) in the same design as the California ones
// (content/cities/template.html). All copy is the captured Nevada copy (content/extra/reno-cities.json).
// The template is written for California, so EDITS swaps the lines that are not true in Nevada:
// no finished projects there yet, and some towns do not allow an ADU to be rented.
const LIKE = '/cities/auburn-adu-builder/';
const QUOTE = '#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D';
const ICONS = [
  '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  '<path d="M2 12 8 7l6 5"/><path d="M4 11v9h8v-9"/><path d="M14 12l4-3 4 3v8h-8"/>',
  '<path d="M3 10 12 4l9 6v10H3z"/><path d="M7 20v-7h10v7M7 16h10"/>',
];
const CHECKS = ['150+ ADUs built across California', 'Licensed, bonded & insured, CA #1094866', '4.9★ from 68 Google reviews', 'Design, permits & construction in-house'];
const STATS = [
  ['150+', 'ADUs completed in California'],
  ['4.9★', 'Google rating, 68 reviews'],
  ['#1094866', 'California license'],
  ['1 team', 'Design, permits & construction'],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const read = (...p) => fs.readFileSync(path.join(process.cwd(), 'content', ...p), 'utf8');
const place = (c) => (c.county === c.name ? c.name : `${c.county} County`);

// Long legal copy reads better in short paragraphs. Splits only after a full sentence, never after "sq. ft." or "S."
function paragraphs(s, max = 300) {
  const out = [''];
  for (const sentence of s.split(/(?<=[a-z0-9)%’][.?!])(?<!\b(?:sq|ft|No|St|Dr|Ave|Sec)\.)\s+(?=[A-Z])/)) {
    const last = out[out.length - 1];
    if (last && (last + ' ' + sentence).length > max) out.push(sentence);
    else out[out.length - 1] = last ? `${last} ${sentence}` : sentence;
  }
  // no one-line leftover at the end
  if (out.length > 1 && out[out.length - 1].length < 90) out.splice(-2, 2, out.slice(-2).join(' '));
  return out.map(esc).join('</p><p class="imk-svc__text">');
}

function must(html, from, to) {
  if (!html.includes(from)) console.warn(`lib/renoCities.js: template line not found, Nevada pages may show California copy: ${from.slice(0, 80)}`);
  return html.split(from).join(to);
}

const EDITS = [
  ['ADU Builders in {{COUNTY}} County</p>', 'ADU Builders in {{PLACE}}, Nevada</p>'],
  ['alt="ADU built by IMKAT Homes near {{CITY}}, CA"', 'alt="{{HERO_ALT}}"'],
  ['Building in {{CITY}} &amp; {{COUNTY}} County', 'Serving {{CITY_PLACE}}'],
  ['Our most requested designs for {{CITY}} lots, rental goals and family living. Every model includes', 'Our most requested designs. Every model includes'],
  ['Architectural plans, engineering and city approvals, all in-house.', 'Architectural plans, engineering and the permit submittal, all in-house.'],
  ['<h3>Move in or rent</h3><p>Your ADU is delivered ready for family, guests or rental income.</p>', '<h3>Walkthrough &amp; handover</h3><p>We walk the finished unit with you, then hand over the keys.</p>'],
  ['ADUs We’ve Built Near {{CITY}}', 'ADU Projects by the Same Team'],
  ['Why Build Now</p>', 'Where We Build</p>'],
  ['<a class="imk-svc__btn" href="/adu-finance/">Explore Financing <span aria-hidden="true">→</span></a>', '<a class="imk-svc__btn" href="/cities/">All Nevada Areas <span aria-hidden="true">→</span></a>'],
  ['ADU Builders Near {{CITY}}', 'Other Nevada Areas Near {{CITY}}'],
  ['We build throughout {{CITY}}, {{COUNTY}} County and the surrounding cities. Pick a nearby city to see its page.', 'Rules change from one county and town to the next. Pick a nearby area to see what applies there.'],
  ['All cities we serve →', 'All Nevada areas →'],
  ['title="Google map of {{CITY}}, CA"', 'title="Google map of {{CITY}}, NV"'],
];

let shared;
function parts(likeId, renoPaths) {
  if (shared) return shared;
  const page = read('wp', 'html', likeId + '.html');
  const cut = (from) => {
    const i = page.indexOf(from);
    const j = page.indexOf('</section>', i);
    return i < 0 || j < 0 ? '' : page.slice(i, j).replace(/\s*<\/div>\s*$/, '');
  };
  let template = read('cities', 'template.html');
  for (const [from, to] of EDITS) template = must(template, from, to);
  // the California rules checklist and FAQ stay out; the Nevada copy covers the rules itself
  template = template.replace(/\{\{(RULES_EXTRA|REVIEWS|FAQ)\}\}/g, '');
  const reno = (html) => html.replace(/href="(\/[^"#?]*)/g, (all, p) => (renoPaths.has('/reno' + p) ? `href="/reno${p}` : all));
  shared = {
    template: reno(template),
    root: '<div class="elementor elementor-location-single imk-svc imk-city" data-imk-custom="1">',
    calc: cut('<div class="imk-city-calc">').replace('<div class="imk-city-calc">', '').replace(/\s*<\/div>\s*$/, ''),
    models: reno(cut('<div class="models-wrapper models-grid city-models">')),
  };
  return shared;
}

// cost calculator with this page's county chosen, Nevada counties first
function calculator(html, county) {
  return html.replace(/(<select[^>]*data-county[^>]*>)([\s\S]*?)(<\/select>)/, (_, open, options, close) => {
    const all = options.match(/<option[\s\S]*?<\/option>/g).map((o) => o.replace(/ selected(="[^"]*")?/, ''));
    const name = (o) => o.replace(/<[^>]+>/g, '').trim();
    const nevada = ['Washoe', 'Carson City', 'Storey', 'Douglas', 'Lyon'];
    const sorted = [...all.filter((o) => nevada.includes(name(o))), ...all.filter((o) => !nevada.includes(name(o)))];
    return open + sorted.map((o) => (name(o) === county ? o.replace('<option', '<option selected=""') : o)).join('') + close;
  });
}

const option = ({ title, text }, i) =>
  `<li><span class="imk-svc-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[i % ICONS.length]}</svg></span><h3>${esc(title)}</h3><p>${esc(text)}</p><a class="imk-svc__link" href="${['/reno/detached-adu/', '/reno/attached-adu/', '/reno/adu-models/'][i]}">${i === 2 ? 'See models →' : 'Learn more →'}</a></li>`;

function nearby(p, city) {
  const far = (c) => Math.hypot(c.lat - city.lat, (c.lng - city.lng) * Math.cos((city.lat * Math.PI) / 180));
  return Object.entries(cities).filter(([q]) => q !== p).sort((a, b) => far(a[1]) - far(b[1])).slice(0, 8);
}

function render(p, city, likeId, renoPaths) {
  const s = parts(likeId, renoPaths);
  const local = city.hero.startsWith('/wp/img/old/');
  const values = {
    QUOTE,
    CITY: esc(city.name),
    PLACE: esc(place(city)),
    CITY_PLACE: esc(place(city) === city.name ? `${city.name}, Nevada` : `${city.name}, ${place(city)}`),
    REGION: 'Northern Nevada',
    HERO: city.hero,
    HERO_ALT: local ? `${esc(city.hero_place || city.name)}, Nevada` : 'ADU built by IMKAT Homes',
    H_HERO: esc(city.h_hero),
    INTRO: esc(city.intro),
    HERO_CHECKS: CHECKS.map((x) => `<li>${esc(x)}</li>`).join(''),
    H_TRUSTED: esc(city.h_reasons),
    TRUSTED: esc(city.reasons),
    STATS: STATS.map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join(''),
    H_OPTIONS: esc(city.h_options),
    OPTIONS_LEAD: esc(city.options_lead),
    OPTIONS: city.options.map(option).join(''),
    MODELS: s.models,
    H_ESTIMATE: esc(city.h_estimate),
    ESTIMATE: esc(city.estimate),
    CALC: calculator(s.calc, city.county),
    H_RULES: esc(city.h_rules),
    REGULATIONS: paragraphs(city.rules),
    H_PROCESS: esc(city.h_process),
    PROCESS: esc(city.process),
    PROJECTS_TEXT: esc(city.projects_text),
    PROJECTS: `<div class="projects-wrapper">${cards.projects.slice(0, 6).map((x) => x.html).join('')}</div>`,
    H_REASONS: esc(city.h_areas),
    REASONS: paragraphs(city.areas),
    NEARBY: nearby(p, city).map(([q, c]) => `<li><a href="${q}">${esc(c.name)}</a></li>`).join(''),
    MAP_Q: encodeURIComponent(`${city.name}, ${place(city) === city.name ? '' : place(city) + ', '}NV`),
    H_CTA: esc(city.h_cta),
    CTA: esc(city.cta),
  };
  return s.root + s.template.replace(/\{\{(\w+)\}\}/g, (m, key) => {
    if (!(key in values)) console.warn(`lib/renoCities.js: no value for ${m} in content/cities/template.html`);
    return values[key] ?? '';
  }) + '</div>';
}

/** Replaces the captured Nevada city pages; their title, description, address and header/footer stay the same. */
export function buildRenoCities(pages) {
  const renoPaths = new Set(Object.keys(pages).filter((p) => p.startsWith('/reno/')));
  return Object.fromEntries(
    Object.entries(cities).filter(([p]) => pages[p]).map(([p, city]) => [p, {
      ...pages[p],
      id: `extra:${p}`,
      schema: [...pages[p].schema, JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HomeAndConstructionBusiness',
        name: 'IMKAT Homes',
        url: 'https://imkatconstruction.com' + p,
        telephone: '+1-916-702-7802',
        areaServed: { '@type': 'Place', name: `${city.name}, NV` },
        description: pages[p].description,
      })],
      html: () => render(p, city, pages[LIKE].id, renoPaths),
    }]),
  );
}
