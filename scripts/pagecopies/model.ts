// Reads a model plan page copied from live (Elementor layout 2347) for scripts/extract-copies.mjs. Each part is
// checked, so the script stops on a page the data does not describe.
import { attr, byDataId, byOpening, decode, inner, plain } from '@/lib/html/elements';
import { readImg } from '@/lib/data/photos';
import { readModelCards } from '@/lib/data/modelCards';
import { modelText } from '@/lib/data/models';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { floorPlanImg, modelRowInner } from '@/lib/render/modelParts';
import { heroPhotoOf } from './heroPhoto';
import { readModel } from './modelValues.mjs';
import type { ModelCopy } from '@/types/pageCopy';
import type { PagePath } from '@/types/content';

// Elementor ids of the model layout (WordPress template 2347). The hero is drawn twice: wide screens and phones.
const PART = {
  hero: '254ff5d',
  category: { wide: '32cee82', phone: 'e89c0a5' },
  name: { wide: '46c47fe', phone: '71e980c' },
  facts: { wide: '5cf5a83', phone: 'f0f8f8d' },
  build: '5168937',
  floorPlan: '9bf748b',
  intro: '4b2f7f9',
  features: '7012723',
  styles: '8ecad26',
  related: '2c57f2b',
} as const;
const LAYOUT = 'elementor-2347';
const DESIGNER = /https:\/\/contradovip\.com\/[^"]+/g;

const items = (html: string | undefined) => [...(html ?? '').matchAll(/<span class="elementor-icon-list-text">([\s\S]*?)<\/span>/g)].map((m) => plain(m[1]!));

/** What content/page-copies/models/ keeps of a model page copied from live, or undefined when it is not one.
 *  @param css the page's own stylesheet */
export function readModelCopy(p: PagePath, id: string, raw: string, css: string): ModelCopy | undefined {
  const rootClass = attr(raw.match(/<div\b[^>]*>/)?.[0] ?? '', 'class');
  if (!rootClass?.includes(LAYOUT)) return undefined;
  // the copy fixes and local links every captured model page gets (lib/content.js, lib/render/polish.ts)
  const html = modelText(raw, p);
  const fail = (what: string): never => {
    throw new Error(`content/wp/html/${id}.html has the model layout but ${what}`);
  };
  const both = (part: { wide: string; phone: string }, read: (html: string | undefined) => string | undefined, what: string) => {
    const wide = read(byDataId(html, part.wide));
    if (!wide) fail(`no ${what}`);
    if (read(byDataId(html, part.phone)) !== wide) fail(`the phone hero's ${what} differs from the wide one`);
    return wide!;
  };
  const link = (w: string | undefined) => w && byOpening(w, /<a\b[^>]*class="elementor-post-info__terms-list-item"/);
  const categoryHref = both(PART.category, (w) => attr(link(w) ?? '', 'href'), 'category link');
  const categoryLabel = both(PART.category, (w) => (link(w) ? plain(link(w)!) : undefined), 'category');
  both(PART.name, (w) => (w ? plain(inner(w)) : undefined), 'name');
  const heroFacts = both(PART.facts, (w) => items(w).join('|') || undefined, 'size and rooms').split('|');
  const features = items(byDataId(html, PART.features));
  if (heroFacts.length !== 3 || features.length !== 4 || features.slice(0, 3).join('|') !== heroFacts.join('|')) fail('features that differ from the hero');
  const designers = [...new Set(html.match(DESIGNER) ?? [])];
  if (designers.length !== 1) fail('not exactly one 3D designer link');
  const floorPlan = byDataId(html, PART.floorPlan);
  const intro = byDataId(html, PART.intro);
  const styles = byDataId(html, PART.styles);
  const related = byDataId(html, PART.related);
  if (!floorPlan || intro === undefined || !styles || !related) fail('no floor plan, overview text, styles or related plans');
  const tabs = [...styles!.matchAll(/<button\b[^>]*class="style-tab[^>]*>([\s\S]*?)<\/button>/g)].map((m) => plain(m[1]!));
  const slides = (styles!.match(/<img\b[^>]*>/g) ?? []).map((tag) => ({ name: plain(attr(tag, 'alt') ?? ''), src: decode(attr(tag, 'src') ?? '') }));
  if (slides.some((slide) => !slide.src)) fail('a style photo without an address');
  const active = plain(styles!.match(/<div class="active-style-name">([\s\S]*?)<\/div>/)?.[1] ?? '');
  if (!tabs.length || tabs.join('|') !== slides.map((s) => s.name).join('|') || active !== tabs[0]) fail('style tabs that do not match their photos');
  const planTag = inner(floorPlan!).trim();
  const mediaId = Number(attr(planTag, 'class')?.match(/\bwp-image-(\d+)\b/)?.[1]);
  if (!Number.isInteger(mediaId)) fail('a floor plan photo without its media id');
  const plan = { photo: readImg(planTag), mediaId };
  sameMarkup(floorPlanImg(plan), planTag, `content/wp/html/${id}.html floor plan`);
  const rowWidget = byDataId(related!, '29b06f9');
  if (!rowWidget) fail('no plan cards in the related row');
  const cards = readModelCards(inner(rowWidget!), `content/wp/html/${id}.html related plans`);
  sameMarkup(modelRowInner(cards), inner(rowWidget!).trim(), `content/wp/html/${id}.html related plans`);
  const was = readModel(raw, css);
  if (!was) return undefined;
  return {
    path: p,
    id,
    rootClass: rootClass!,
    was: { name: was.name, area: was.area, bedrooms: was.bedrooms, bathrooms: was.bathrooms, closets: was.closets, heroPhoto: was.heroPhoto },
    heroPhoto: heroPhotoOf(raw, PART.hero),
    category: { label: categoryLabel, href: decode(categoryHref) },
    floorPlan: plan,
    related: cards,
  };
}
