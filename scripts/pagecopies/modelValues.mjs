// The editable values of a model plan page copied from live (Elementor layout 2347), for scripts/extract-copies.mjs.
import { attr, decode, inside, tidy } from '../../lib/html/eventFields.mjs';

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
 *  @returns {import('../../lib/html/modelFields.mjs').ModelFields | null} null when the HTML is not a model page of this layout */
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
