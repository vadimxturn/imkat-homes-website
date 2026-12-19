// The compact cost calculator (owner, 2026-12-18: "revert the calculator"; this is the design the site had from
// December 10 to 16): result card, four size buttons with a -/+ stepper, county list and one button. Same prices as the
// original (lib/calculator/pricing.ts). It is run by initImkCalc in public/wp/js/app.js and styled in custom.css
// ("Cost calculator (compact)"). The original design is still in lib/calculator/markup.ts (originalCalculatorHtml):
// to go back, point calculatorHtml there.
import { getSite } from '@/lib/data/sites';
import { COUNTIES, estimate, markupOf, usd } from '@/lib/calculator/pricing';
import type { CalculatorOptions, County } from '@/types/calculator';

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const k = (n: number): string => (n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : `$${Math.round(n / 1000)}K`);

function ordered(first: string[] = []): County[] {
  const head = first.map((name) => {
    markupOf(name);
    return COUNTIES.find((c) => c.name === name)!;
  });
  return [...head, ...COUNTIES.filter((c) => !first.includes(c.name))];
}

/** HTML of one compact calculator */
export function compactCalculatorHtml(o: CalculatorOptions): string {
  if (o.county) markupOf(o.county);
  const list = ordered(o.firstCounties);
  // no county asked for: the first of the page's own counties (Reno: Washoe), else Sacramento
  const county = o.county ?? o.firstCounties?.[0] ?? 'Sacramento';
  const price = estimate(o.size, markupOf(county));
  const head = o.head
    ? `<div class="imk-calc__head"><p class="imk-calc__eyebrow"><span></span>${esc(o.head.eyebrow)}</p><h2 class="imk-calc__title"${o.head.id ? ` id="${esc(o.head.id)}"` : ''}>${esc(o.head.title)}</h2><p class="imk-calc__sub">${esc(o.head.text)}</p></div>`
    : '';
  const sizes = o.presets
    .map((p) => `<button type="button" role="radio" class="imk-calc__size" data-size="${p.size}" aria-checked="${p.size === o.size}"><b>${esc(p.label)}</b><span>${usd(p.size)} sq ft</span></button>`)
    .join('');
  const options = list.map((c) => `<option value="${c.markup}"${c.name === county ? ' selected' : ''}>${esc(c.name)}</option>`).join('');
  return [
    `<div class="imk-calc" data-imk-calc data-imk-start="${o.size}">`,
    head,
    '<div class="imk-calc__card">',
    `<div class="imk-calc__result" aria-live="polite"><span class="imk-calc__label">Estimated total</span><span class="imk-calc__range"><b data-low>${k(price.low)}</b> – <b data-high>${k(price.high)}</b></span><span class="imk-calc__monthly">or about <b data-monthly>$${usd(price.monthly)}</b>/mo with financing*</span></div>`,
    `<div class="imk-calc__field"><span class="imk-calc__flabel">Size</span><div class="imk-calc__sizes" role="radiogroup" aria-label="ADU size">${sizes}</div>`,
    `<div class="imk-calc__stepper"><button type="button" data-step="-50" aria-label="Smaller">−</button><output data-size-out>${usd(o.size)} sq ft</output><button type="button" data-step="50" aria-label="Larger">+</button></div></div>`,
    `<label class="imk-calc__field"><span class="imk-calc__flabel">County</span><select class="imk-calc__county" data-county>${options}</select></label>`,
    `<a class="imk-calc__cta" href="${esc(getSite('main').quoteHref)}">Get My Exact Quote</a>`,
    '<p class="imk-calc__note">Includes design, engineering &amp; construction. Permits and utility connections are quoted separately. *Monthly estimate depends on credit and lender.</p>',
    '</div></div>',
  ].join('');
}
