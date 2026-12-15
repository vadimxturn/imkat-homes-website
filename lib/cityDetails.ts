import details from '@/content/extra/city-details.json';
import type { CityRules, CityRulesKey } from '@/types/content';

// The old office sites (/sacramento/, /bay-area/, /san-jose/, /walnut-creek/) had their own page for most cities, with the
// city's code section, sizes, setbacks and fees. Those addresses now open the main city page, so that text is shown there
// in its own section after "Permits & Rules". Text: content/extra/city-details.json, by page address.
// Cities whose main page already has its own rules text with figures (Danville, Davis, Folsom…) are left out on purpose.
// Uses the design of the questions section (.imk-faq in custom.css).
const TITLES: [CityRulesKey, string][] = [
  ['permit', 'The permit and the code'],
  ['where', 'Where we build'],
  ['lot', 'How many units fit on one lot'],
  ['detached', 'Detached ADU: size, height and setbacks'],
  ['attached', 'Attached ADU'],
  ['garage', 'Garage conversion'],
  ['fees', 'Permit and impact fees'],
  ['steps', 'From your address to move-in'],
];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Three sentences a paragraph. "sq. ft.", "St." and "No." do not end one.
function paragraphs(text: string): string {
  const sentences = text.split(/(?<!\b(?:sq|ft|St|No)\.)(?<=[.!?])\s+(?=[A-Z])/);
  const out: string[] = [];
  for (let i = 0; i < sentences.length; i += 3) out.push(sentences.slice(i, i + 3).join(' '));
  if (out.length > 1 && out.at(-1)!.length < 60) out.splice(-2, 2, `${out.at(-2)} ${out.at(-1)}`);
  return out.map((p) => `<p>${esc(p)}</p>`).join('');
}

function section(city: Partial<CityRules>, name: string): string {
  const items = TITLES.filter(([key]) => city[key]).map(([key, title], i) =>
    `<details class="imk-faq__item" name="imk-city-law"${i === 0 ? ' open=""' : ''}><summary><span>${title}</span><i aria-hidden="true" class="imk-faq__icon"></i></summary>` +
    `<div class="imk-faq__a imk-city-law__a">${paragraphs(city[key]!)}</div></details>`).join('');
  return '<section class="imk-faq imk-city-law" aria-labelledby="city-law"><div class="imk-faq__inner"><div class="imk-faq__head">' +
    `<p class="imk-faq__eyebrow"><span></span>${name} ADU Rules</p><h2 class="imk-faq__title" id="city-law">What You Can Build in ${name}</h2>` +
    '<p class="imk-faq__text">Size, height, setbacks, fees and permits. Local rules change and some depend on the lot, so we confirm them for your address before we design.</p>' +
    '<div class="imk-faq__help"><strong>Not sure what fits your lot?</strong><span>Send us the address and we’ll check it.</span>' +
    '<a class="imk-faq__btn" href="/contact-us/">Ask About Your Lot<span aria-hidden="true">→</span></a></div></div>' +
    `<div class="imk-faq__list">${items}</div></div></section>\n`;
}

// page id (as in content/wp/pages.json, "cities-daly-city-adu-builder") -> rules
const byId: Record<string, Partial<CityRules>> = Object.fromEntries(
  Object.entries(details as Record<string, Partial<CityRules>>).map(([p, city]) => [p.replace(/^\/|\/$/g, '').replace('/', '-'), city]),
);

export function cityDetails(id: string, html: string): string {
  const city = byId[id];
  if (!city) return html;
  const name = html.match(/ADU Builders Near ([^<]+)<\/h2>/)?.[1];
  const at = html.search(/<section[^>]*aria-labelledby="city-process"/);
  if (!name || at < 0) {
    console.warn(`lib/cityDetails.ts: no place for the local rules on ${id}`);
    return html;
  }
  return html.slice(0, at) + section(city, name) + html.slice(at);
}
