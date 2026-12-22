// Every model plan page of the main site (/models/…/) and of /reno/models/…/ in one shape (types/model.ts):
//   content/model-pages/<site>/<slug>.json   its texts and photos, edited in the CMS
//   content/page-copies/models/…             the plan's photo sizes, related plans and classes, as copied from live
import { pagePath } from '@/lib/data/validate';
import { fixProjectCopy } from '@/lib/text/projectCopy';
import { fixCopy, localLinks } from '@/lib/seo';
import { pathSet } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import { modelFiles, type ModelFile } from '@/lib/data/modelEdits';
import { pageCopies } from '@/lib/data/pageCopies';
import { anotherPhoto } from '@/lib/data/photoEdits';
import type { PagePath, SiteId } from '@/types/content';
import type { ModelCopy } from '@/types/pageCopy';
import type { Model } from '@/types/model';
import recaptured from '@/content/wp/recaptured.json';

/** The copy fixes and local links of a model page's text. A page copied again from live keeps live's text as it is */
export const modelText = (html: string, p: PagePath): string =>
  localLinks(fixCopy(p.startsWith('/reno/') ? renoCopy(html) : p in recaptured ? html : fixProjectCopy(html)), pathSet());

function fromFiles(e: ModelFile, copy: ModelCopy, site: SiteId): Model & { sourceId: string } {
  const p = pagePath(e.path, `content/model-pages ${e.path}`);
  const t = (s: string) => modelText(s, p);
  // the size as the page's lists show it: "702 sq ft"
  const fact = (s: string) => t(`<span class="elementor-icon-list-text">${s}</span>`).replace(/<[^>]+>/g, '');
  const { photo, mediaId } = copy.floorPlan;
  const newHero = e.heroPhoto !== copy.was.heroPhoto;
  return {
    sourceId: copy.id,
    path: p,
    site,
    live: p in recaptured,
    heroPhoto: newHero ? e.heroPhoto : copy.heroPhoto,
    ...(newHero && { newHero }),
    rootClass: copy.rootClass,
    name: t(e.name),
    category: copy.category,
    facts: { area: fact(e.area), bedrooms: fact(e.bedrooms), bathrooms: fact(e.bathrooms), closets: fact(e.closets) },
    designerHref: e.designerUrl,
    floorPlan: { mediaId, photo: e.floorPlan.url !== photo.src ? anotherPhoto(photo, e.floorPlan) : { ...photo, alt: e.floorPlan.alt } },
    introHtml: t(e.introHtml),
    styles: e.styles.map((s) => ({ name: s.name, src: s.url })),
    related: copy.related,
  };
}

let cache: Map<PagePath, Model & { sourceId: string }> | undefined;
function models() {
  if (cache) return cache;
  cache = new Map();
  for (const site of ['main', 'reno'] as const)
    for (const e of modelFiles(site)) {
      const copy = pageCopies('models', site).get(e.path);
      if (!copy) throw new Error(`${e.path}: no file in content/page-copies/models/${site}/ (scripts/extract-copies.mjs)`);
      const model = fromFiles(e, copy, site);
      cache.set(model.path, model);
    }
  return cache;
}

/** The model drawn at this address, if `recordId` is the page record it was read from */
export function getModel(path: string, recordId?: string): Model | undefined {
  const model = models().get(path as PagePath);
  return model && (recordId === undefined || model.sourceId === recordId) ? model : undefined;
}

export const allModels = (): Model[] => [...models().values()];

/** The top of a model page as lib/backgrounds.js needs it to find the photo to load first */
export const modelHeroSource = ({ rootClass, heroPhoto, newHero }: Model): string =>
  `<div class="${rootClass}"><div class="elementor-element elementor-element-254ff5d" data-id="254ff5d"${newHero ? ` style="background-image:url('${heroPhoto!.replace(/'/g, '%27')}')"` : ''}></div></div>`;
