// The editable values of a model plan page (Elementor layout 2347): read from the page's HTML and put back into it, and
// into the plan's cards on other pages. Plain JavaScript, so scripts/extract-model-pages.mjs reads them the same way as
// the site (lib/data/modelEdits.ts). A value that is not changed leaves the HTML as it is.
import { attr, attribute, decode, inside, newPhoto, replaceAt, text, tidy } from './eventFields.mjs';

/** @typedef {{ name: string, area: string, bedrooms: string, bathrooms: string, closets: string, designerUrl: string, introHtml: string, heroPhoto: string, floorPlan: { url: string, alt: string }, styles: { name: string, url: string }[] }} ModelFields */

const HERO = '254ff5d';
const NAME = ['46c47fe', '71e980c']; // the hero is drawn twice: wide screens and phones
const FACTS = ['5cf5a83', 'f0f8f8d', '7012723']; // both heroes and "Model features"
const FACT = ['area', 'bedrooms', 'bathrooms', 'closets'];
const INTRO = '4b2f7f9';
const PLAN = '9bf748b';
const STYLES = '8ecad26';
const DESIGNER = /https:\/\/contradovip\.com\/[^"]+/g;
const HEADING = /<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/;
const FACT_TEXT = /(<span class="elementor-icon-list-text">)([\s\S]*?)(<\/span>)/g;
// the photo behind the top of the page: in the page's own <style>, on the older copies in its stylesheet
const HERO_RULE = new RegExp(`(elementor-element-${HERO}\\b[^{]*\\{[^}]*?background-image:\\s*url\\(["']?)([^"')]+)`);

const within = (html, id, change) => {
  const r = inside(html, id);
  return r ? replaceAt(html, r, change(html.slice(...r))) : html;
};
const trimmed = (html, id) => {
  const r = inside(html, id);
  if (!r) return null;
  const s = html.slice(...r);
  const lead = s.length - s.trimStart().length;
  return [r[0] + lead, r[0] + lead + s.trim().length];
};
const factsOf = (html, id) => { const r = inside(html, id); return r ? [...html.slice(...r).matchAll(FACT_TEXT)].map((m) => tidy(m[2])) : []; };
const topStyle = (html) => html.match(/^\s*<style\b[^>]*>[\s\S]*?<\/style>/)?.[0] ?? '';

/** @param {string} html @param {string} [css] the page's own stylesheet
 *  @returns {ModelFields | null} null when the HTML is not a model page of this layout */
export function readModel(html, css = '') {
  const name = inside(html, NAME[0]);
  const plan = inside(html, PLAN);
  const styles = inside(html, STYLES);
  const facts = factsOf(html, FACTS[2]);
  if (!name || !plan || !styles || facts.length !== 4) return null;
  const planTag = html.slice(...plan).match(/<img\b[^>]*>/)?.[0] ?? '';
  const intro = trimmed(html, INTRO);
  const [area, bedrooms, bathrooms, closets] = facts;
  return {
    name: tidy(html.slice(...name).match(HEADING)?.[2] ?? ''),
    area, bedrooms, bathrooms, closets,
    designerUrl: decode(html.match(DESIGNER)?.[0] ?? ''),
    introHtml: intro ? html.slice(...intro) : '',
    heroPhoto: topStyle(html).match(HERO_RULE)?.[2] ?? css.match(HERO_RULE)?.[2] ?? '',
    floorPlan: { url: attr(planTag, 'src'), alt: attr(planTag, 'alt') },
    styles: (html.slice(...styles).match(/<img\b[^>]*>/g) ?? []).map((tag) => ({ name: attr(tag, 'alt').trim(), url: attr(tag, 'src') })),
  };
}

/** The names of the values in `fields` that are not those of `was` */
export const modelChanges = (was, fields) => Object.keys(was).filter((k) => JSON.stringify(was[k]) !== JSON.stringify(fields[k]));

const stylesHtml = (styles) =>
  `<div class="elementor-shortcode"><div class="model-style-slider"><div class="active-style-name">${text(styles[0].name)}</div><div class="style-tabs">` +
  styles.map((s, i) => `<button class="style-tab${i ? '' : ' active'}" data-slide="${i}">${text(s.name)}</button>`).join('') +
  `</div><div class="slick-style-slider">${styles.map((s) => `<div class="slide-item"><img src="${attribute(s.url)}" alt="${attribute(s.name)}"></div>`).join('')}</div></div></div>`;

/** The page with `fields` in place of its own values.
 *  @param {string} html @param {ModelFields} fields @param {string} [css] */
export function writeModel(html, fields, css = '') {
  const was = readModel(html, css);
  if (!was) return html;
  const changed = modelChanges(was, fields);
  let out = html;
  if (changed.includes('name')) for (const id of NAME) out = within(out, id, (s) => s.replace(HEADING, (all, _tag, inner) => all.replace(`>${inner}<`, () => `>${text(fields.name)}<`)));
  if (changed.some((k) => FACT.includes(k)))
    for (const id of FACTS) {
      let i = 0;
      out = within(out, id, (s) => s.replace(FACT_TEXT, (all, a, _was, b) => { const k = FACT[i++]; return changed.includes(k) ? a + text(fields[k]) + b : all; }));
    }
  if (changed.includes('designerUrl')) out = out.replace(DESIGNER, () => attribute(fields.designerUrl));
  if (changed.includes('introHtml')) out = replaceAt(out, trimmed(out, INTRO), fields.introHtml);
  if (changed.includes('floorPlan')) out = within(out, PLAN, (s) => s.replace(/<img\b[^>]*>/, (tag) => newPhoto(tag, fields.floorPlan, was.floorPlan.url === fields.floorPlan.url)));
  if (changed.includes('styles')) out = within(out, STYLES, () => stylesHtml(fields.styles));
  if (changed.includes('heroPhoto')) {
    const own = topStyle(out);
    const rule = `<style id="elementor-frontend-inline-css">.elementor-2347 .elementor-element.elementor-element-${HERO}{background-image:url("${fields.heroPhoto}");}</style>`;
    out = HERO_RULE.test(own) ? own.replace(HERO_RULE, (_, a) => a + fields.heroPhoto) + out.slice(own.length) : rule + out;
    // and on the section itself, where lib/backgrounds.js looks for the photo to load first
    out = out.replace(new RegExp(`(<div\\b[^>]*data-id="${HERO}")(?: style="background-image:[^"]*")?`), (_, a) => `${a} style="background-image:url('${fields.heroPhoto.replace(/'/g, '%27')}')"`);
  }
  return out;
}

const fileOf = (url) => url.split('/').pop().replace(/\.\w+$/, '').replace(/-\d+x\d+$/, '').replace(/-scaled$/, '');
const CARD = /<div class="(?:model-card|adu-project-model-card)">/g;

/** The plan cards in `html` (lists of plans, and "the plan of this home" on project pages) with the changed values of
 *  each plan. A text or photo of a card that was not the plan page's own stays as it is.
 *  @param {string} html @param {(path: string) => { was: ModelFields, now: ModelFields } | null} edited */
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
