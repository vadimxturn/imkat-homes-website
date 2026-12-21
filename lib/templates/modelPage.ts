// The section list of the model pages, per site (content/templates/model-page.json).
import config from '@/content/templates/model-page.json';
import { loadTemplate, type LoadedTemplate } from '@/lib/templates/load';
import type { SiteId } from '@/types/content';
import type { ModelSection, ModelSectionType } from '@/types/templates';

const REQUIRED: Record<ModelSectionType, string[]> = {
  modelHero: ['build', 'consult.label', 'consult.href'],
  modelOverview: ['title', 'featuresTitle'],
  modelStyles: [],
  modelDesigner: ['eyebrow', 'title', 'text', 'button', 'photoLabel'],
  modelResources: ['eyebrow', 'title', 'text'],
  modelReviews: [],
  modelCta: ['title', 'build', 'consult.label', 'consult.href'],
  modelBuy: ['cost.title', 'compare.title'],
  modelRelated: [],
  modelFaq: ['questions'],
};

const cache = new Map<SiteId, LoadedTemplate<ModelSection>>();

export function modelPageTemplate(site: SiteId): LoadedTemplate<ModelSection> {
  let template = cache.get(site);
  if (!template) {
    template = loadTemplate<ModelSection>('content/templates/model-page.json', config, site, REQUIRED, { nevada: site === 'reno' });
    cache.set(site, template);
  }
  return template;
}
