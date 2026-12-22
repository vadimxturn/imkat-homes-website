// The values of a model plan (content/model-pages/), and its cards on other pages.
import { attr, newPhoto, text, tidy } from './eventFields.mjs';

/** @typedef {{ name: string, area: string, bedrooms: string, bathrooms: string, closets: string, designerUrl: string, introHtml: string, heroPhoto: string, floorPlan: { url: string, alt: string }, styles: { name: string, url: string }[] }} ModelFields */
/** The values a card shows, and the main photo
 *  @typedef {Pick<ModelFields, 'name' | 'area' | 'bedrooms' | 'bathrooms' | 'closets' | 'heroPhoto'>} CardFields */

const FACT = ['area', 'bedrooms', 'bathrooms', 'closets'];

/** The names of the values in `fields` that are not those of `was` */
export const modelChanges = (was, fields) => Object.keys(was).filter((k) => JSON.stringify(was[k]) !== JSON.stringify(fields[k]));

const fileOf = (url) => url.split('/').pop().replace(/\.\w+$/, '').replace(/-\d+x\d+$/, '').replace(/-scaled$/, '');
const CARD = /<div class="(?:model-card|adu-project-model-card)">/g;

/** The plan cards in `html` (lists of plans, and "the plan of this home" on project pages) with the changed values of
 *  each plan. A text or photo of a card that was not the plan page's own stays as it is.
 *  @param {string} html @param {(path: string) => { was: CardFields, now: CardFields } | null} edited */
export function writeModelCards(html, edited) {
  const starts = [...html.matchAll(CARD)].map((m) => m.index);
  if (!starts.length) return html;
  let out = html.slice(0, starts[0]);
  starts.forEach((start, n) => {
    // to the end of the card's own <div>
    const tags = /<(\/?)div\b[^>]*>/g;
    tags.lastIndex = start;
    let end = html.length;
    for (let depth = 0, t; (t = tags.exec(html)); ) if (!(depth += t[1] ? -1 : 1)) { end = tags.lastIndex; break; }
    let card = html.slice(start, end);
    const path = card.match(/<a\b[^>]*\bhref="(?:https:\/\/(?:www\.)?imkatconstruction\.com)?(\/[^"#?]+)"/)?.[1];
    const e = path && edited(path.replace(/^\/(?:sacramento|san-jose|bay-area|walnut-creek)\//, '/'));
    if (e) {
      const { was, now } = e;
      const changed = modelChanges(was, now);
      const put = (s) => { const k = ['name', ...FACT].find((f) => changed.includes(f) && was[f] === tidy(s)); return k ? s.replace(/\S[\s\S]*\S|\S/, () => text(now[k])) : s; };
      card = card.replace(/>([^<>]*[^<>\s][^<>]*)</g, (_, s) => `>${put(s)}<`);
      if (changed.includes('heroPhoto') && was.heroPhoto)
        card = card.replace(/<img\b[^>]*>/g, (tag) => (fileOf(attr(tag, 'src')) === fileOf(was.heroPhoto) ? newPhoto(tag, { url: now.heroPhoto, alt: attr(tag, 'alt') }, false) : tag));
    }
    out += card + html.slice(end, starts[n + 1] ?? html.length);
  });
  return out;
}
