// Ways a phone number of content/settings/sites.json is written in captured pages, as patterns to find it by.
// Only North American numbers ("+1" and ten digits).
import settings from '@/content/settings/sites.json';
import type { Phone } from '@/types/site';

/** The main number as written in the stored texts (content/), its ten digits. Do not change it with the number: the
 *  texts keep it, and withMainPhone() puts in the number of content/settings/sites.json when a text is read. */
export const storedMainPhone = '9167027802';

/** The ten digits without the country code: "9167027802" */
export function phoneDigits(phone: Phone): string {
  const digits = phone.e164.replace(/^\+1/, '');
  if (!/^\d{10}$/.test(digits)) throw new Error(`content/settings/sites.json: "${phone.e164}" is not a +1 number with ten digits`);
  return digits;
}

const parts = (phone: Phone) => {
  const d = phoneDigits(phone);
  return [d.slice(0, 3), d.slice(3, 6), d.slice(6)] as const;
};

/** "916-702-7802" */
export const phoneDashed = (phone: Phone): string => parts(phone).join('-');

/** Patterns that find the number, each global. `loose` lets spaces vary in the display form and accepts any separator in
 *  tel: links ("tel:+1 916.702.7802") */
export function phonePatterns(phone: Phone, { loose = false } = {}) {
  const [area, exchange, line] = parts(phone);
  return {
    display: new RegExp(`\\(${area}\\)${loose ? '\\s*' : ' '}${exchange}-${line}`, 'g'),
    dashed: new RegExp(`${area}-${exchange}-${line}`, 'g'),
    tel: loose ? new RegExp(`tel:\\+?1?[-.\\s]?${area}[-.\\s]?${exchange}[-.\\s]?${line}`, 'gi') : new RegExp(`tel:\\+?1?${area}${exchange}${line}`, 'g'),
  };
}

const SPACE = '(?:[-.\\s]|&nbsp;|%20)';
const [AREA, EXCHANGE, LINE] = [storedMainPhone.slice(0, 3), storedMainPhone.slice(3, 6), storedMainPhone.slice(6)];
// the number in any written form, "+1" before it or not; the digits next to it must not be part of a longer number
const STORED = new RegExp(`(?<!\\d|\\d\\.)((?:1${SPACE}?)?\\(?)${AREA}(\\)?${SPACE}{0,3})${EXCHANGE}(${SPACE}?)${LINE}(?!\\d)`, 'g');
const swapped = new WeakMap<object, unknown>();

/** Stored text or data with the main number of content/settings/sites.json in place of the stored one, written the same
 *  way ("(916) 702-7802", "916-702-7802", "tel:+19167027802"). Every reader of content/ passes what it reads through
 *  this first, so the patterns above find the number that is there. */
export function withMainPhone<T>(value: T): T {
  const digits = phoneDigits(settings.main.phone);
  if (digits === storedMainPhone) return value;
  const put = (_: string, before: string, gap: string, dash: string) => before + digits.slice(0, 3) + gap + digits.slice(3, 6) + dash + digits.slice(6);
  const swap = (v: unknown): unknown => {
    if (typeof v === 'string') return v.replace(STORED, put);
    if (!v || typeof v !== 'object') return v;
    if (!swapped.has(v)) swapped.set(v, Array.isArray(v) ? v.map(swap) : Object.fromEntries(Object.entries(v).map(([k, x]) => [swap(k), swap(x)])));
    return swapped.get(v);
  };
  return swap(value) as T;
}
