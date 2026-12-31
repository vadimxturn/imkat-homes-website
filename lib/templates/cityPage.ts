// The section list of the city pages, per site (content/templates/city-page.json).
import config from '@/content/templates/city-page.json';
import { loadTemplate, type LoadedTemplate } from '@/lib/templates/load';
import type { SiteId } from '@/types/content';
import type { CitySection, CitySectionType } from '@/types/templates';

// Fields each section type must fill ("a.b" for nested ones)
const REQUIRED: Record<CitySectionType, string[]> = {
  hero: ['eyebrow', 'primary.label', 'primary.href', 'secondary.label', 'secondary.href', 'chip'],
  team: ['photo.src', 'photo.alt', 'caption', 'eyebrow', 'primary.label', 'primary.href', 'secondary.label', 'secondary.href'],
  options: ['eyebrow'],
  models: ['eyebrow', 'title', 'text', 'link.label', 'link.href'],
  cost: ['eyebrow'],
  rules: ['eyebrow', 'image.src', 'image.alt'],
  localRules: ['eyebrow', 'title', 'text', 'help.title', 'help.text', 'help.link.label', 'help.link.href'],
  process: ['eyebrow'],
  projects: ['eyebrow', 'title', 'link.label', 'link.href'],
  reasons: ['eyebrow', 'button.label', 'button.href'],
  reviews: [],
  faq: [],
  nearby: ['eyebrow', 'title', 'text', 'all.label', 'all.href', 'mapTitle'],
  cta: ['eyebrow', 'primary.label', 'primary.href'],
};

// "phoenix": the city pages of the Phoenix office (Arizona), without the California cost calculator
type CityTemplateKey = SiteId | 'phoenix';
const cache = new Map<CityTemplateKey, LoadedTemplate<CitySection>>();

export function cityPageTemplate(site: CityTemplateKey): LoadedTemplate<CitySection> {
  let template = cache.get(site);
  if (!template) {
    template = loadTemplate<CitySection>('content/templates/city-page.json', config, site as SiteId, REQUIRED, { nevada: site === 'reno' });
    cache.set(site, template);
  }
  return template;
}
