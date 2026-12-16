// Ways a phone number of content/settings/sites.json is written in captured pages, as patterns to find it by.
// Only North American numbers ("+1" and ten digits).
import type { Phone } from '@/types/site';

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
