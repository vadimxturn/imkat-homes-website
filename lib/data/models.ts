// Every model plan page of the main site (/models/…/) and of /reno/models/…/ in one shape (types/model.ts), read from
// the captured WordPress pages. A page whose HTML is not the shared model layout stays a captured page.
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import { attr, byDataId, byOpening, decode, inner, plain } from '@/lib/html/elements';
import { pagePath } from '@/lib/data/validate';
import { fixProjectCopy } from '@/lib/text/projectCopy';
import { heroPhotoOf } from '@/lib/data/heroPhoto';
import { fixCopy, localLinks } from '@/lib/seo';
import { pathSet } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import type { PageRecord, PagePath, SiteId } from '@/types/content';
import { readImg } from '@/lib/data/photos';
import { readModelCards } from '@/lib/data/modelCards';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { floorPlanImg, modelRowInner } from '@/lib/render/modelParts';
import type { Model, ModelStyle } from '@/types/model';
import styleFixes from '@/content/extra/model-styles.json';
import recaptured from '@/content/wp/recaptured.json';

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
const IS_MODEL = /^(\/reno)?\/models\/[a-z0-9-]+\/$/;
const DESIGNER = /https:\/\/contradovip\.com\/[^"]+/g;

const read = (id: string) => fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', `${id}.html`), 'utf8');
const items = (html: string | undefined) => [...(html ?? '').matchAll(/<span class="elementor-icon-list-text">([\s\S]*?)<\/span>/g)].map((m) => plain(m[1]!));

function fromCaptured(p: PagePath, page: PageRecord, site: SiteId): (Model & { sourceId: string }) | undefined {
  const raw = read(page.id);
  const rootClass = attr(raw.match(/<div\b[^>]*>/)?.[0] ?? '', 'class');
  if (!rootClass?.includes(LAYOUT)) return undefined;
  // the copy fixes and local links every captured model page gets (lib/content.js, lib/render/polish.ts)
  // a page copied again from live keeps live's text as it is
  const live = p in recaptured;
  const html: string = localLinks(fixCopy(site === 'reno' ? renoCopy(raw) : live ? raw : fixProjectCopy(raw)), pathSet());
  const fail = (what: string): never => {
    throw new Error(`lib/data/models.ts: content/wp/html/${page.id}.html has the model layout but ${what}`);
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
  const name = both(PART.name, (w) => (w ? plain(inner(w)) : undefined), 'name');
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
  const styles_ = live ? slides : fixStyles(p, slides, fail);
  const [area, bedrooms, bathrooms, closets] = features as [string, string, string, string];
  const planTag = inner(floorPlan!).trim();
  const mediaId = Number(attr(planTag, 'class')?.match(/\bwp-image-(\d+)\b/)?.[1]);
  if (!Number.isInteger(mediaId)) fail('a floor plan photo without its media id');
  const plan = { photo: readImg(planTag), mediaId };
  sameMarkup(floorPlanImg(plan), planTag, `content/wp/html/${page.id}.html floor plan`);
  const rowWidget = byDataId(related!, '29b06f9');
  if (!rowWidget) fail('no plan cards in the related row');
  const cards = readModelCards(inner(rowWidget!), `content/wp/html/${page.id}.html related plans`);
  sameMarkup(modelRowInner(cards), inner(rowWidget!).trim(), `content/wp/html/${page.id}.html related plans`);
  return {
    sourceId: page.id,
    path: p,
    site,
    live,
    heroPhoto: heroPhotoOf(raw, PART.hero),
    rootClass: rootClass!,
    name,
    category: { label: categoryLabel, href: decode(categoryHref) },
    facts: { area, bedrooms, bathrooms, closets },
    designerHref: decode(designers[0]!),
    floorPlan: plan,
    introHtml: inner(intro!),
    styles: styles_,
    related: cards,
  };
}

// content/extra/model-styles.json: pictures the captured page shows for the wrong style or the wrong plan
function fixStyles(p: string, slides: ModelStyle[], fail: (what: string) => never): ModelStyle[] {
  const fix = (styleFixes as Record<string, { keep?: string[]; swap?: string[] }>)[p.split('/').filter(Boolean).pop()!];
  if (!fix) return slides;
  const names = slides.map((s) => s.name);
  if (fix.swap && fix.swap.length !== 2) fail('model-styles.json: swap needs exactly two styles');
  for (const n of [...(fix.keep ?? []), ...(fix.swap ?? [])]) if (!names.includes(n)) fail(`model-styles.json names a style "${n}" the page does not have`);
  let out = slides;
  if (fix.swap) {
    const [a, b] = fix.swap.map((n) => slides.find((s) => s.name === n)!);
    out = out.map((s) => (s === a ? { ...s, src: b!.src } : s === b ? { ...s, src: a!.src } : s));
  }
  if (fix.keep) out = out.filter((s) => fix.keep!.includes(s.name));
  return out;
}

let cache: Map<PagePath, Model & { sourceId: string }> | undefined;
function models() {
  if (cache) return cache;
  cache = new Map();
  const captured: [Record<string, PageRecord>, SiteId][] = [
    [mainPages as Record<string, PageRecord>, 'main'],
    [renoPages as Record<string, PageRecord>, 'reno'],
  ];
  for (const [pages, site] of captured) {
    for (const [p, page] of Object.entries(pages)) {
      if (!IS_MODEL.test(p)) continue;
      const model = fromCaptured(pagePath(p, `content/wp/pages ${p}`), page, site);
      if (model) cache.set(model.path, model);
    }
  }
  return cache;
}

/** The model drawn at this address, if `recordId` is the page record it was read from */
export function getModel(path: string, recordId?: string): Model | undefined {
  const model = models().get(path as PagePath);
  return model && (recordId === undefined || model.sourceId === recordId) ? model : undefined;
}

export const allModels = (): Model[] => [...models().values()];
