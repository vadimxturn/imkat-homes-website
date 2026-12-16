// Pages and templates still carry the compact calculator that tools/clean_calc.py wrote (`<div class="imk-calc"
// data-imk-calc>`). At render time each one becomes the original calculator, with the same starting choices: its
// heading, its county, the counties it lists first, and on model pages the start size and plan buttons.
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

/** Every compact calculator in a piece of HTML, replaced by the original one */
export function restoreCalculators(html: string): string {
  if (!html.includes(OPENING)) return html;
  let out = '';
  let from = 0;
  for (let at = html.indexOf(OPENING); at >= 0; at = html.indexOf(OPENING, from)) {
    const block = elementAt(html, at);
    if (!block) throw new Error('calculator: a compact calculator without its closing tag');
    out += html.slice(from, at) + calculatorHtml(optionsOf(block));
    from = at + block.length;
  }
  return out + html.slice(from);
}
