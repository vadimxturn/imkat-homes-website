// The original cost calculator (the WordPress plugin's design: slider, size pills, county list, total with its
// typical range, monthly card), drawn from typed options. Same classes as the plugin, so its stylesheet
// (components/calculator/calculator.css) applies. The script that runs it is components/calculator/CalculatorRuntime.tsx.
import { getSite } from '@/lib/data/sites';
import { COUNTIES, estimate, markupOf, sliderPercent, usd } from '@/lib/calculator/pricing';
import type { CalculatorOptions, County } from '@/types/calculator';
import { compactCalculatorHtml } from '@/lib/calculator/compact';

/** HTML of one calculator, as every page draws it: the compact design (owner, 2026-12-18) */
export const calculatorHtml = (o: CalculatorOptions): string => compactCalculatorHtml(o);

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icon = (d: string, size: number, color: string, joins = false): string =>
  `<svg aria-hidden="true" fill="none" height="${size}" viewBox="0 0 24 24" width="${size}" xmlns="http://www.w3.org/2000/svg"><path d="${d}" stroke="${color}" stroke-linecap="round"${joins ? ' stroke-linejoin="round"' : ''} stroke-width="2"></path></svg>`;
const MINUS = icon('M5 12H19', 16, '#8C7355');
const PLUS = icon('M12 5V19M5 12H19', 16, '#8C7355');
const CHEVRON = icon('M6 9L12 15L18 9', 18, '#8C7355', true);
const CHECK = icon('M20 6L9 17L4 12', 16, '#9B7E56', true);
const ARROW = icon('M5 12H19M19 12L13 6M19 12L13 18', 18, '#0F0F0F', true);

/** The counties in the order a page wants them: its own first, then the rest as in the original list */
function ordered(first: string[] = []): County[] {
  const head = first.map((name) => {
    markupOf(name); // throws on a name the list does not have
    return COUNTIES.find((c) => c.name === name)!;
  });
  return [...head, ...COUNTIES.filter((c) => !first.includes(c.name))];
}

/** HTML of one calculator in the original design (not used since 2026-12-18; see lib/calculator/compact.ts) */
export function originalCalculatorHtml(o: CalculatorOptions): string {
  if (o.county) markupOf(o.county); // a county the list does not have stops the build
  const price = estimate(o.size, o.county ? markupOf(o.county) : 0);
  const at = sliderPercent(o.size);
  const head = o.head
    ? `<div class="adu_new_turkey_title"><div class="adun_ter_subhead">${esc(o.head.eyebrow)}</div><h2${o.head.id ? ` id="${esc(o.head.id)}"` : ''}>${esc(o.head.title)}</h2><p>${esc(o.head.text)}</p></div>`
    : '';
  const pills = o.presets
    .map((p) => `<button aria-pressed="${p.size === o.size}" class="adu_pill${p.size === o.size ? ' active' : ''}" data-size="${p.size}" type="button"><span class="adu_pill_title">${esc(p.label)}</span><span class="adu_pill_sub">${usd(p.size)} SF</span></button>`)
    .join('');
  const options = [`<option value=""${o.county ? '' : ' selected'}>Select County</option>`]
    .concat(ordered(o.firstCounties).map((c) => `<option value="${esc(c.name)}" data-markup="${c.markup}"${c.name === o.county ? ' selected' : ''}>${esc(c.name)}</option>`))
    .join('');
  return [
    `<div class="adu_max_container" data-adu-calc="" data-size="${o.size}"><div class="adu_new_turkey_wrap">`,
    `<div class="adu_calc_left_col">${head}`,
    '<div class="adu_size_section"><div class="adu_size_header"><div class="adu_new_controllers_title">Choose ADU Size</div><div class="buttons">',
    `<button aria-label="Decrease ADU size" class="adu_step_btn adu_btn_less" data-step="-1" type="button">${MINUS}</button>`,
    `<div class="calculate_input_show"><span class="adu_size_val_text" aria-live="polite">${o.size}</span> <span class="adu_sf_unit">SF</span></div>`,
    `<button aria-label="Increase ADU size" class="adu_step_btn adu_btn_more" data-step="1" type="button">${PLUS}</button>`,
    '</div></div>',
    `<div class="adu_slider_container"><div class="adu_custom_slider" role="slider" tabindex="0" aria-label="ADU size in square feet" aria-valuemin="300" aria-valuemax="1200" aria-valuenow="${o.size}">`,
    `<div class="adu_slider_track"><div class="adu_slider_fill" style="width:${at}%"></div></div><div class="adu_slider_thumb" style="left:${at}%"></div></div>`,
    '<div class="adu_slider_labels"><span>300 SF</span><span>1,200 SF</span></div></div>',
    `<div class="adu_preset_pills">${pills}</div></div>`,
    '<div class="adu_divider"></div>',
    `<div class="adu_county_wrapper"><div class="adu_new_cutom-field__title">County</div><div class="adu_new_cutom-field__check">${CHEVRON}`,
    `<select aria-label="Select county" class="calculate_input_show adu_county_check" name="county">${options}</select></div>`,
    '<p class="adu_county_helper">Labor and material rates vary by county. This adjusts your estimate.</p></div>',
    '</div>',
    '<div class="adu_calc_right_col"><div class="adu_summary_top" aria-live="polite">',
    `<div class="adu_est_total_label">Estimated Total</div><div class="adu_new_total-price">$<span class="adu_total_price_text">${usd(price.total)}</span></div>`,
    `<div class="adu_typical_range">Typical range $<span class="adu_range_low_text">${usd(price.low)}</span> to $<span class="adu_range_high_text">${usd(price.high)}</span></div>`,
    '<div class="adu_monthly_card"><div class="adu_monthly_title">Monthly</div><div class="adu_monthly_sub">Estimated · your rate depends on credit and lender</div>',
    `<div class="adu_monthly_price_wrap">$<span class="adu_monthly_price_text">${usd(price.monthly)}</span><span class="adu_mo_suffix">/mo</span></div></div>`,
    `<div class="adu_included_box"><div class="adu_included_title">Included in your estimate</div><ul class="adu_included_list"><li>${CHECK} Design &amp; engineering</li><li>${CHECK} Construction &amp; finishes</li></ul>`,
    '<p class="adu_included_note">Permits and utility connections are quoted separately, as they vary by property.</p></div></div>',
    `<div class="adu_new_cost_calc__bottom"><a class="btn adu_cta_btn" href="${esc(getSite('main').quoteHref)}">Get Your Free ADU Estimate ${ARROW}</a><div class="adu_cta_subtext">Free consultation · No obligation</div></div>`,
    '</div></div></div>',
  ].join('');
}
