// Pages and templates still carry the compact calculator that tools/clean_calc.py wrote (`<div class="imk-calc"
// data-imk-calc>`), and pages copied from live later (tools/capture_office.py) carry the WordPress plugin's own markup
// (`<div class="adu_max_container">`, run by jQuery there). At render time each one becomes our calculator
// (lib/calculator/markup.ts), with the same starting choices: its heading, its county, the counties it lists first,
// and on model pages the start size and plan buttons.
import { elementAt, attr, decode, plain } from '@/lib/html/elements';
import { calculatorHtml } from '@/lib/calculator/markup';
import { COUNTIES, PRESETS, START_SIZE } from '@/lib/calculator/pricing';
import type { CalculatorHead, CalculatorOptions } from '@/types/calculator';

/** The heading the original calculator has wherever a page gives it none of its own */
export const DEFAULT_HEAD: CalculatorHead = {
  eyebrow: 'Cost Calculator',
  title: 'Estimate Your ADU Cost in Minutes',
  text: 'Pick a size and your county. See your estimated total and monthly payment instantly, no email required.',
};
// clean_calc.py chose Sacramento where a page asked for no county; the original shows "Select County" there
const TOOL_DEFAULT = 'Sacramento';
const OPENING = '<div class="imk-calc" data-imk-calc';
// the plugin's markup as WordPress sends it (ours adds data-adu-calc, so it is not read twice)
const PLUGIN = '<div class="adu_max_container">';

/** The counties a list puts before the original order (Reno: the five Nevada ones) */
export function leadingCounties(names: string[]): string[] {
  for (let n = 0; n <= names.length; n += 1) {
    const rest = COUNTIES.map((c) => c.name).filter((c) => !names.slice(0, n).includes(c));
    if (rest.join('|') === names.slice(n).join('|')) return names.slice(0, n);
  }
  throw new Error(`calculator: a county list that is not the original one (${names.join(', ')})`);
}

/** The choices of one compact calculator */
export function optionsOf(block: string): CalculatorOptions {
  const options = [...block.matchAll(/<option\b([^>]*)>([^<]*)<\/option>/g)].map((m) => ({ name: plain(m[2]!), selected: /\bselected\b/.test(m[1]!) }));
  const chosen = options.find((o) => o.selected)?.name;
  const firstCounties = leadingCounties(options.map((o) => o.name));
  const start = Number(attr(block.slice(0, block.indexOf('>') + 1), 'data-imk-start')) || START_SIZE;
  const buttons = [...block.matchAll(/<button\b[^>]*class="imk-calc__size"[^>]*data-size="(\d+)"[^>]*>\s*<b>([\s\S]*?)<\/b>/g)].map((m) => ({ label: decode(plain(m[2]!)), size: Number(m[1]) }));
  const standard = buttons.length === PRESETS.length && buttons.every((b, i) => b.size === PRESETS[i]!.size);
  return {
    head: block.includes('class="imk-calc__head"') ? DEFAULT_HEAD : undefined,
    size: start,
    presets: standard || !buttons.length ? [...PRESETS] : buttons,
    county: chosen && !(chosen === TOOL_DEFAULT && !firstCounties.length) ? chosen : undefined,
    firstCounties,
  };
}

/** The choices of one calculator in the plugin's own markup */
export function pluginOptionsOf(block: string): CalculatorOptions {
  const text = (re: RegExp) => {
    const m = block.match(re);
    return m ? decode(plain(m[1]!)) : '';
  };
  const title = text(/<h2\b[^>]*>([\s\S]*?)<\/h2>/);
  const options = [...block.matchAll(/<option\b([^>]*)>([^<]*)<\/option>/g)]
    .map((m) => ({ name: plain(m[2]!), value: attr(`<option${m[1]!}>`, 'value'), selected: /\bselected\b/.test(m[1]!) }))
    .filter((o) => o.value !== '' && o.name !== 'Select County');
  const pills = [...block.matchAll(/<div\b[^>]*class="adu_pill[^"]*"[^>]*data-size="(\d+)"[^>]*>\s*<span class="adu_pill_title">([\s\S]*?)<\/span>/g)].map((m) => ({ label: decode(plain(m[2]!)), size: Number(m[1]) }));
  const start = Number(plain(block.match(/class="adu_size_val_text"[^>]*>([^<]*)</)?.[1] ?? '')) || START_SIZE;
  return {
    head: title ? { eyebrow: text(/class="adun_ter_subhead"[^>]*>([\s\S]*?)<\/div>/), title, text: text(/<\/h2>\s*<p\b[^>]*>([\s\S]*?)<\/p>/) } : undefined,
    size: start,
    presets: pills.length ? pills : [...PRESETS],
    county: options.find((o) => o.selected)?.name,
    firstCounties: leadingCounties(options.map((o) => o.name)),
  };
}

function replaceAll(html: string, opening: string, options: (block: string) => CalculatorOptions): string {
  if (!html.includes(opening)) return html;
  let out = '';
  let from = 0;
  for (let at = html.indexOf(opening); at >= 0; at = html.indexOf(opening, from)) {
    const block = elementAt(html, at);
    if (!block) throw new Error('calculator: a calculator without its closing tag');
    out += html.slice(from, at) + calculatorHtml(options(block));
    from = at + block.length;
  }
  return out + html.slice(from);
}

/** Every compact or plugin calculator in a piece of HTML, replaced by ours */
export function restoreCalculators(html: string): string {
  return replaceAll(replaceAll(html, OPENING, optionsOf), PLUGIN, pluginOptionsOf);
}
