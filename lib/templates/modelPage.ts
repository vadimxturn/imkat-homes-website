// The section list of the model pages, per site (content/templates/model-page.json).
import config from '@/content/templates/model-page.json';
import { loadTemplate, type LoadedTemplate } from '@/lib/templates/load';
import type { SiteId } from '@/types/content';
import type { ModelSection, ModelSectionType } from '@/types/templates';

const REQUIRED: Record<ModelSectionType, string[]> = {
  modelHero: ['build', 'consult.label', 'consult.href'],
  modelOverview: ['title', 'featuresTitle'],
  modelStyles: [],
  modelBuy: ['cost.eyebrow', 'cost.title', 'compare.eyebrow', 'compare.title', 'compare.text', 'compare.duplexText', 'compare.columns.plan', 'compare.columns.size', 'compare.columns.rooms', 'compare.columns.cost', 'compare.columns.fees', 'compare.current', 'compare.note'],
  modelShared: ['block'],
  modelRelated: [],
  modelFaq: [],
};

const cache = new Map<SiteId, LoadedTemplate<ModelSection>>();

export function modelPageTemplate(site: SiteId): LoadedTemplate<ModelSection> {
  let template = cache.get(site);
  if (!template) {
    template = loadTemplate<ModelSection>('content/templates/model-page.json', config, site, REQUIRED, { nevada: site === 'reno' });
    if (!template.sharedFrom) throw new Error(`content/templates/model-page.json: "${site}" names no "sharedFrom" model`);
    cache.set(site, template);
  }
  return template;
}
