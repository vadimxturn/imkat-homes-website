import fs from 'node:fs';
import path from 'node:path';
import data from '@/content/extra/buyer-pages.json';

// Model pages (/models/…/) and project pages (/project/…/) of the main site: what the plan costs, how it compares,
// which finished homes match it, and answers for that size. Everything comes from what the site already says:
// sizes and rooms from public/wp/cards.json, prices from the site's own calculator, and state rules as checked in
// docs/city-details-check.md. content/extra/buyer-pages.json: which project was built from which plan ("plans", only
// where the project page says so), projects that are not a new detached home ("kinds"), and projects whose page gives
// two different room counts ("unsure": never shown as a match).
const QUOTE = '#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D';
const read = (...p) => fs.readFileSync(path.join(process.cwd(), ...p), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clean = (s) => s.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const num = (n) => n.toLocaleString('en-US');

// --- prices: the same numbers as the cost calculator in app.js (initImkCalc). Change them in both places. ---
const BASE = { 328: 101305, 462: 115055, 500: 119100, 588: 128115, 692: 135820, 704: 137642, 736: 140925, 738: 153390, 748: 159560, 1035: 193980, 1183: 203750 };
const SIZES = Object.keys(BASE).map(Number);
const MARKUP = { Sacramento: 0, 'El Dorado': 0, Yolo: 0, Placer: 12, Solano: 10, 'Contra Costa': 18, Alameda: 30, 'Santa Clara': 45 };
function price(size, county = 'Sacramento') {
  const near = SIZES.reduce((best, x) => (Math.abs(size - x) < Math.abs(size - best) ? x : best));
  const total = Math.round(BASE[near] * 1.4 * (1 + MARKUP[county] / 100));
  const k = (n) => `$${num(Math.round(n / 1000) * 1000)}`;
  return { low: k(total * 0.92), high: k(total * 1.08), monthly: `$${num(Math.round(total * 0.007))}`, text: `${k(total * 0.92)} to ${k(total * 1.08)}` };
}
const short = (s) => s.replace(/,000$/, 'K');

// --- models and projects ---
function load() {
  const cards = JSON.parse(read('public', 'wp', 'cards.json'));
  const common = (html) => {
    const t = clean(html);
    return {
      size: +(t.match(/\b([\d,]{3,5})(?:\s*(?:SQFT|sq))?\s+\d+ Bedroom/i)?.[1] || '0').replace(/,/g, ''),
      beds: +(t.match(/(\d+) Bedroom/i)?.[1] || 0),
      baths: +(t.match(/([\d.]+) Bathroom/i)?.[1] || 0),
      photo: html.match(/<img\b[^>]*\bsrc="([^"]+)"/)[1],
    };
  };
  const models = cards.models.map(({ href, html }) => {
    const name = clean(html.match(/class="model-title"[^>]*>([\s\S]*?)<\/h3>/)[1]);
    const m = { href, html, name: name.replace('L1', 'L-1').replace('Y1', 'Y-1'), ...common(html) };
    m.kind = m.size < 400 ? 'studio' : /y-1/.test(href) ? 'duplex' : 'home';
    return m;
  }).sort((a, b) => a.size - b.size);
  const projects = cards.projects.map(({ href, html }) => {
    const name = clean(html.match(/class="project-title"[^>]*>([\s\S]*?)<\/h2>/)[1]);
    const place = clean(html.match(/class="project-location"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '');
    const city = place.replace(/,?\s*(CA|Area|California)\b.*$/i, '').trim();
    return { href, html, name, city, ...common(html), kind: data.kinds[href] || (/duplex/i.test(href + name) ? 'duplex' : 'home'), plan: data.plans[href] };
  });
  return { models, projects };
}
let store;
const all = () => (store ??= load());

const word = (n) => ['', 'one', 'two', 'three', 'four'][n] || n;
const rooms = (x) => `${x.kind === 'studio' ? 'Studio' : `${x.beds} bed`}, ${x.baths} bath`;
const label = (m) => (m.kind === 'studio' ? 'studio' : m.kind === 'duplex' ? 'duplex' : `${word(m.beds)}-bedroom`);

function matches(size, beds, kind, skip, plan) {
  const isDuplex = kind === 'duplex';
  return all().projects
    .filter((p) => p.href !== skip && p.size && !data.unsure.includes(p.href) && (p.kind === 'duplex') === isDuplex && (isDuplex || p.kind === 'home'))
    .map((p) => ({ ...p, built: Boolean(plan) && p.plan === plan, off: Math.abs(p.size - size) + (isDuplex ? 0 : Math.abs(p.beds - beds) * 150) }))
    .filter((p) => p.built || p.off <= (isDuplex ? 700 : 160))
    .sort((a, b) => b.built - a.built || a.off - b.off)
    .slice(0, 3);
}
function closestPlan(p) {
  if (p.plan) return all().models.find((m) => m.href === p.plan);
  if (!p.size || !['home', 'duplex'].includes(p.kind)) return null;
  const near = all().models
    .filter((m) => (m.kind === 'duplex') === (p.kind === 'duplex') && (p.kind === 'duplex' || m.beds === p.beds))
    .sort((a, b) => Math.abs(a.size - p.size) + Math.abs(a.baths - p.baths) * 40 - Math.abs(b.size - p.size) - Math.abs(b.baths - p.baths) * 40)[0];
  return near && Math.abs(near.size - p.size) <= 130 ? near : null;
}
const cityPage = (city, paths) => {
  const slug = (city === 'Tahoe Park' ? 'Sacramento' : city).toLowerCase().replace(/[^a-z]+/g, '-');
  return [`/cities/${slug}-adu-builder/`, `/cities/${slug}/`].find((p) => paths.has(p));
};

// --- state rules for a size (Government Code 66311.5, 66314, 66317, 66321 and 66323) ---
const feeNote = (m) => (m.kind === 'duplex' ? 'Depends on the lot' : m.size <= 750 ? 'No impact fees' : 'Impact fees can apply');
function feeAnswer(size) {
  if (size < 500) return 'No impact fees and no school fees. State law rules out local impact fees on an ADU with 750 sq. ft. of interior livable space or less, and school fees on one under 500 sq. ft. You still pay for the permit itself, and for utility connections if your lot needs them.';
  if (size <= 750) return 'No impact fees. State law rules them out on an ADU with 750 sq. ft. of interior livable space or less. School fees can apply from 500 sq. ft. You also pay for the permit itself, and for utility connections if your lot needs them.';
  return 'Probably. Above 750 sq. ft. of interior livable space a city can charge impact fees, but only in proportion to the size of your main house. School fees can apply too. We work out the real amounts for your address before you decide.';
}
function fitAnswer(m) {
  const end = ' Slope, easements, trees, septic systems and HOA rules can change the answer, so we check your lot first.';
  if (m.kind === 'duplex') return 'It depends on the lot. Two separate homes follow different rules from a single ADU, and your city, your zoning and what already stands on the lot all matter. Send us the address and we check it before you spend money on plans.';
  if (m.size <= 800) return `On most lots, yes. State law says cities must allow one detached ADU of up to 800 sq. ft. on a lot with a house, with side and rear setbacks of 4 ft., even if local lot coverage or floor area limits would not leave room for it.${end}`;
  if (m.size <= 1000 && m.beds > 1) return `In most cities, yes. A city that sets its own size limit must still allow at least 1,000 sq. ft. for an ADU with two bedrooms or more. Above 800 sq. ft., local lot coverage and front setback rules can apply.${end}`;
  return `It depends on your city. A city may limit ADUs with two bedrooms or more to 1,000 sq. ft. Many allow up to 1,200 sq. ft., which leaves room for this plan.${end}`;
}
const WAIT = 'Once the application is complete, state law gives your city 60 days to decide on an ADU next to an existing house. We prepare the drawings, the engineering and the application, and answer the city’s comments.';

// --- markup ---
const faqItem = ([q, a]) => `<details class="imk-faq__item" name="imk-faq-0"><summary><span>${esc(q)}</span><i aria-hidden="true" class="imk-faq__icon"></i></summary><div class="imk-faq__a"><p>${a}</p></div></details>`;
function addFaq(html, items, title, intro) {
  const open = '<div class="imk-faq__list">';
  if (!html.includes(open)) return html;
  return html
    .replace(/(<details class="imk-faq__item"[^>]*?) open(="")?/g, '$1')
    .replace(open, () => open + items.map(faqItem).join('').replace('name="imk-faq-0"', 'name="imk-faq-0" open=""'))
    .replace(/(<h2 class="imk-faq__title">)[\s\S]*?(<\/h2>)/, (_, a, b) => a + esc(title) + b)
    .replace(/(<p class="imk-faq__text">)[\s\S]*?(<\/p>)/, (_, a, b) => a + esc(intro) + b);
}
const card = (p, tag) => `<li class="imk-buy-card"><a href="${p.href}">
<img class="imk-buy-project" src="${p.photo}" alt="" width="400" height="280" loading="lazy">
${tag ? `<span class="imk-buy-card__tag">${esc(tag)}</span>` : ''}<h3>${esc(p.name)}</h3>
<p>${esc([p.city, p.size && `${num(p.size)} sq ft`, p.kind === 'duplex' ? 'duplex' : rooms(p)].filter(Boolean).join(' · '))}</p>
</a></li>`;

// the captured "related" rows (one for computers, one for phones) showed the same three cards on every page:
// put the matching ones there
function relate(html, open, items, draw = (x) => x.html) {
  if (!items.length) return html;
  let out = '';
  let rest = html;
  for (let at = rest.indexOf(open); at >= 0; at = rest.indexOf(open)) {
    const from = rest.indexOf('>', at) + 1;
    const tags = /<(\/?)div\b[^>]*>/g;
    tags.lastIndex = from;
    let depth = 1;
    let end = from;
    for (let t = tags.exec(rest); t; t = tags.exec(rest)) {
      depth += t[1] ? -1 : 1;
      end = t.index;
      if (!depth) break;
    }
    out += rest.slice(0, from) + items.map((x) => draw(x, rest.slice(from, end))).join('\n');
    rest = rest.slice(end);
  }
  return out + rest;
}

// a phone card: the first captured one with this project's link, photo and facts
function phoneCard(p, captured) {
  const first = captured.slice(0, captured.indexOf('<div class="project-item-mg">', 10));
  const facts = [p.size ? num(p.size) : '', p.beds || '', p.baths || ''];
  let i = 0;
  return first
    .replace(/href="[^"]*"/g, `href="${p.href}"`)
    .replace(/<img\b[^>]*>/, () => p.html.match(/<img\b[^>]*>/)[0].replace(/ sizes="[^"]*"/, ' sizes="50vw"'))
    .replace(/(<h3[^>]*><a[^>]*>)[^<]*/, (_, a) => a + esc(p.name))
    .replace(/(<div class="project-location-mg">[\s\S]*?<p>)[^<]*/, (_, a) => a + esc(p.city))
    .replace(/<span class="meta-item-mg">([\s\S]*?<\/svg>)[^<]*<\/span>/g, (_, svg) => {
      const v = facts[i++];
      return v ? `<span class="meta-item-mg">${svg} ${v}</span>` : '';
    });
}

// the calculator of the financing page, starting at this plan; its size buttons become the closest plans
function calculator(m, near) {
  const html = read('content', 'wp', 'html', 'adu-finance.html');
  const from = html.indexOf('<div class="imk-calc"');
  const to = html.indexOf('</div>', html.indexOf('class="imk-calc__note"', from));
  const p = price(m.size);
  const sizes = near.map((x) => `<button aria-checked="${x === m}" class="imk-calc__size" data-size="${x.size}" role="radio" type="button"><b>${esc(x.name.replace('Model ', ''))}</b><span>${num(x.size)} sq ft</span></button>`).join('');
  return `${html.slice(from, to)}</div></div>`
    .replace(/<div class="imk-calc__head">[\s\S]*?<\/div>/, '')
    .replace('data-imk-calc=""', `data-imk-calc="" data-imk-start="${m.size}"`)
    .replace(/(role="radiogroup">)[\s\S]*?(<\/div>)/, (_, a, b) => a + sizes + b)
    .replace('aria-label="ADU size"', 'aria-label="ADU plan"').replace('>Size</span>', '>Plan</span>')
    .replace(/(data-low="">)[^<]*/, (_, a) => a + short(p.low)).replace(/(data-high="">)[^<]*/, (_, a) => a + short(p.high))
    .replace(/(data-monthly="">)[^<]*/, (_, a) => a + p.monthly).replace(/(data-size-out="">)[^<]*/, (_, a) => `${a}${num(m.size)} sq ft`);
}

function modelPage(html, href) {
  const { models } = all();
  const m = models.find((x) => x.href === href);
  if (!m) return html;
  const near = [m, ...models.filter((x) => x !== m && x.kind !== 'duplex').sort((a, b) => Math.abs(a.size - m.size) - Math.abs(b.size - m.size) || Math.abs(a.beds - m.beds) - Math.abs(b.beds - m.beds)).slice(0, 3)]
    .sort((a, b) => a.size - b.size); // smallest first
  const homes = matches(m.size, m.beds, m.kind, null, m.href);
  const built = homes.filter((p) => p.built).length;
  const priced = m.kind !== 'duplex';
  const p = priced && price(m.size);
  const cost = priced && `About ${p.text} in Sacramento County for a ${num(m.size)} sq. ft. home. That covers design, engineering and construction. Permits and utility connections are quoted separately. In Contra Costa County the same plan comes to about ${price(m.size, 'Contra Costa').text}, and in Santa Clara County about ${price(m.size, 'Santa Clara').text}.`;

  const sections = `<div class="imk-buy">
${priced ? `<section class="imk-svc-sec imk-svc-sec--cream" aria-labelledby="buy-cost"><div class="imk-svc__inner">
<div class="imk-buy__head"><p class="imk-eyebrow">Cost</p><h2 class="imk-svc__title" id="buy-cost">What ${esc(m.name)} costs to build</h2>
<p class="imk-svc__text">${cost}</p></div>
${calculator(m, near)}
</div></section>` : ''}
<section class="imk-svc-sec" aria-labelledby="buy-compare"><div class="imk-svc__inner">
<div class="imk-buy__head"><p class="imk-eyebrow">Compare</p><h2 class="imk-svc__title" id="buy-compare">${esc(m.name)} next to the closest plans</h2>
<p class="imk-svc__text">${m.kind === 'duplex' ? 'Two separate homes in one building, next to our largest single homes.' : 'A little more space, or a little less? See what changes.'}</p></div>
<div class="imk-buy-table"><table><thead><tr><th scope="col">Plan</th><th scope="col">Size</th><th scope="col">Rooms</th><th scope="col">Typical cost*</th><th scope="col">City fees</th></tr></thead><tbody>
${(m.kind === 'duplex' ? [...near.filter((x) => x !== m), m] : near).map((x) => `<tr${x === m ? ' class="is-this"' : ''}><th scope="row">${x === m ? `${esc(x.name)} <small>This plan</small>` : `<a href="${x.href}">${esc(x.name)}</a>`}</th><td data-l="Size">${num(x.size)} sq ft</td><td data-l="Rooms">${rooms(x)}</td><td data-l="Typical cost">${x.kind === 'duplex' ? 'Quoted per lot' : `${short(price(x.size).low)} – ${short(price(x.size).high)}`}</td><td data-l="City fees">${feeNote(x)}</td></tr>`).join('\n')}
</tbody></table></div>
<p class="imk-buy__note">*Sacramento County, from our cost calculator. It is a starting point, not a quote.</p>
</div></section>
${homes.length ? `<section class="imk-svc-sec imk-svc-sec--cream" aria-labelledby="buy-homes"><div class="imk-svc__inner">
<div class="imk-buy__head"><p class="imk-eyebrow">Finished homes</p><h2 class="imk-svc__title" id="buy-homes">${built ? `${esc(m.name)}, built` : `Homes we have built close to ${esc(m.name)}`}</h2>
<p class="imk-svc__text">${built ? `Real photos of ${built === 1 ? 'a home' : 'homes'} built from this plan${built < homes.length ? ', and others of a similar size' : ''}.` : 'No finished example of this exact plan is on the site yet. These are the closest in size and rooms.'}</p></div>
<ul class="imk-buy-grid">${homes.map((x) => card(x, x.built ? 'Built from this plan' : 'Similar size')).join('')}</ul>
</div></section>` : ''}
</div>
`;
  const at = html.indexOf('<div class="elementor-element elementor-element-797534c');
  const spot = at > 0 ? at : html.indexOf('<section aria-labelledby="imk-rev-title"');
  if (spot < 0) { console.warn(`buyerPages: no place for the new sections on ${href}`); return html; }
  const faq = [
    ...(priced ? [[`How much does ${m.name} cost to build?`, cost]] : [[`How much does ${m.name} cost to build?`, 'A duplex is quoted per lot, because it needs two sets of utilities, two entrances and two kitchens. Ask for a free estimate and we price it for your address.']]),
    [`Can I build ${m.name} on my lot?`, fitAnswer(m)],
    ...(m.kind === 'duplex' ? [] : [[`Will I pay city fees for a ${num(m.size)} sq. ft. ADU?`, feeAnswer(m.size)]]),
    ['How long does the permit take?', WAIT],
    [`Can I change the ${m.name} plan?`, 'Yes. The plan comes in Classic, Spanish, Modern and Farmhouse styles, and you can change finishes, colors and the layout. Try it in our <a href="/customize-adu/">3D design tool</a>, or pick one of the <a href="/interior/">interior packages</a>.'],
  ];
  const related = near.filter((x) => x !== m);
  const page = html.slice(0, spot) + sections + relate(html.slice(spot), '<div class="models-wrapper models-grid"', related);
  return addFaq(page, faq, `Questions about ${m.name}`, `Cost, fees, permits and changes for this ${label(m)} plan, and answers about ADUs in general.`);
}

function projectPage(html, href, paths) {
  const p = all().projects.find((x) => x.href === href);
  if (!p) return html;
  const sure = !data.unsure.includes(href);
  const plan = sure ? closestPlan(p) : null;
  const county = data.counties[p.city];
  const city = cityPage(p.city, paths);
  const homes = p.size ? matches(p.size, p.beds, p.kind === 'duplex' ? 'duplex' : 'home', href) : [];
  const priced = p.kind === 'home' && p.size && county;
  const cost = priced && price(p.size, county);
  const rows = [
    plan && [p.plan ? 'Built from' : 'Closest plan', `<a href="${plan.href}">${esc(plan.name)}</a>, ${num(plan.size)} sq ft, ${plan.kind === 'duplex' ? 'two homes' : rooms(plan).toLowerCase()}`],
    priced && ['A new one this size', `About ${cost.text} in ${county} County`],
    p.kind === 'home' && p.size && ['City fees', p.size <= 750 ? 'No impact fees at this size, by state law' : 'Impact fees can apply above 750 sq. ft.'],
    city && ['Local rules', `<a href="${city}">Building an ADU in ${esc(p.city)}</a>`],
  ].filter(Boolean);
  const section = `<div class="imk-buy"><section class="imk-svc-sec imk-svc-sec--cream" aria-labelledby="buy-like"><div class="imk-svc__inner">
<div class="imk-buy-like${plan ? '' : ' imk-buy-like--wide'}"><div>
<p class="imk-eyebrow">Build one like it</p><h2 class="imk-svc__title" id="buy-like">A home like this on your lot</h2>
<dl class="imk-buy-facts">${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<div class="imk-svc__ctas"><a class="imk-svc__btn" href="${QUOTE}">Get a Free Estimate <span aria-hidden="true">→</span></a>${plan ? `<a class="imk-svc__btn imk-svc__btn--ghost" href="${plan.href}">See ${esc(plan.name)}</a>` : '<a class="imk-svc__btn imk-svc__btn--ghost" href="/adu-models/">See All Plans</a>'}</div>
${priced ? '<p class="imk-buy__note">Cost from our calculator: design, engineering and construction of a new detached home. Permits and utility connections are quoted separately.</p>' : ''}
</div>${plan ? `<a class="imk-buy-plan" href="${plan.href}"><img class="imk-buy-model" src="${plan.photo}" alt="${esc(plan.name)} ADU plan" width="620" height="413" loading="lazy"><span>${esc(plan.name)} · ${num(plan.size)} sq ft</span></a>` : ''}</div>
</div></section></div>
`;
  const spot = html.indexOf('<section aria-labelledby="imk-rev-title"');
  if (spot < 0) { console.warn(`buyerPages: no place for the new section on ${href}`); return html; }
  const faq = [
    priced && ['How much would a home like this cost today?', `A new detached ADU of ${num(p.size)} sq. ft. comes to about ${cost.text} in ${county} County, for design, engineering and construction. Permits and utility connections are quoted separately. Your lot and finishes change the number, so ask us for a free estimate.`],
    p.kind === 'home' && p.size && ['Could I build this on my lot?', fitAnswer(p)],
    p.kind === 'home' && p.size && [`Are there city fees for a ${num(p.size)} sq. ft. ADU?`, feeAnswer(p.size)],
    ['How long does the permit take?', WAIT],
  ].filter(Boolean);
  const town = all().projects.filter((x) => x.city === p.city);
  const row = [...new Set([...homes, ...town, ...all().projects])].filter((x) => x.href !== href).slice(0, 3); // same size, else same city, else featured
  const page = html.slice(0, spot) + section + relate(
    relate(html.slice(spot), '<div class="projects-wrapper related-projects-wrapper"', row),
    '<div class="projects-wrapper-new layout-mobile-grid related-projects-wrapper-mobile"', row, phoneCard);
  return addFaq(page, faq, 'Questions about a home like this', 'Cost, fees and permits for a home of this size, and answers about ADUs in general.');
}

// Slips in the captured project and model texts
const COPY = [
  [/built inMartinez California/g, 'built in Martinez, California'],
  [/Our A1 ADU Model is the epitome of modern luxury living\.This/g, 'Our A1 ADU Model is the epitome of modern luxury living. This'],
  [/touches throughout\.An open-plan/g, 'touches throughout. An open-plan'],
  [/Customer choose to paint/g, 'The customer chose to paint'],
  [/Customer choose the french modern/g, 'The customer chose the French Modern'],
  [/Project was complete within/g, 'The project was completed within'],
  [/also includes out stucco finish/g, 'also includes a stucco finish'],
  [/This ADU is prefect for/g, 'This ADU is perfect for'],
  [/Crested ADU Video Your\b/g, 'Crested ADU Video Tour'],
  [/Explore our B2 Model ADU and customize it/g, 'Explore our B1 Model ADU and customize it'],
];

const hrefOf = (id) => id.replace(/^(models|project)-/, '/$1/') + '/';
export const isBuyerPage = (id) => /^(models|project)-/.test(id);
export function buyerPage(id, html, paths) {
  if (!isBuyerPage(id)) return html;
  const href = hrefOf(id);
  const fixed = COPY.reduce((h, [a, b]) => h.replace(a, b), html);
  return id.startsWith('models-') ? modelPage(fixed, href) : projectPage(fixed, href, paths);
}

/** own title and description where WordPress had a generic or wrong one ("ADU Builder in Sacramento" for a home in Alamo) */
export function buyerMeta(id, page) {
  if (!isBuyerPage(id)) return {};
  const href = hrefOf(id);
  const generic = / - ADU Builder in Sacramento \| /.test(page.title);
  if (id.startsWith('models-')) {
    const m = all().models.find((x) => x.href === href);
    if (!m || !(generic || /^461 Sqft/.test(page.title))) return {};
    const what = m.kind === 'studio' ? 'Studio ADU' : `${m.beds}-Bedroom ADU`;
    return {
      title: `${m.name}: ${num(m.size)} Sq Ft ${what} Floor Plan & Cost | IMKAT`,
      description: `${m.name} is a ${num(m.size)} sq ft ${m.kind === 'studio' ? 'studio' : `${m.beds}-bedroom, ${m.baths}-bath`} ADU plan. See the floor plan, typical cost (about ${price(m.size).text} in Sacramento County), similar plans and homes we have built.`,
    };
  }
  const p = all().projects.find((x) => x.href === href);
  const wrong = ['/project/ascolano-adu/', '/project/auburn-adu-2/', '/project/943-sqft-spanish-adu/'].includes(href);
  if (!p || !p.city || !(generic || wrong)) return {};
  const sure = !data.unsure.includes(href);
  const size = p.size ? `${num(p.size)} Sq Ft ` : '';
  if (!p.size && p.kind === 'home') return { title: `${p.name} in ${p.city}, CA | IMKAT Homes`, description: page.description || `Photos and details of the ${p.name}, a backyard home IMKAT Homes built in ${p.city}, California. See similar projects and ask for a free estimate.` };
  const own = /^\d|^Duplex ADU$|^Attached ADU$/i.test(p.name) ? '' : `${p.name}: `;
  const type = p.kind === 'duplex' ? 'Duplex ADU' : p.kind === 'attached' ? 'Attached ADU' : p.kind === 'conversion' ? 'Garage Conversion' : p.kind === 'office' ? 'Backyard Office' : !own && sure && p.beds ? `${p.beds}-Bedroom ADU` : 'ADU';
  const out = { title: `${own}${size}${type} in ${p.city}, CA | IMKAT Homes` };
  if (!(page.description?.length >= 50) || wrong) {
    out.description = `Photos and details of ${p.kind === 'duplex' ? 'a duplex' : p.kind === 'attached' ? 'an attached' : 'an'} ADU we built in ${p.city}${p.size ? `: ${num(p.size)} sq ft${sure && p.beds ? `, ${p.beds} bed, ${p.baths} bath` : ''}` : ''}. ${p.kind === 'home' ? 'See what a home like it costs today, similar plans and similar projects' : 'See similar projects and ask for a free estimate for your lot'}.`;
  }
  return out;
}
