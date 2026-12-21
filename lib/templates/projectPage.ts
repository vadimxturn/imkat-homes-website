// The section list of the project pages, per site (content/templates/project-page.json).
import config from '@/content/templates/project-page.json';
import { loadTemplate, type LoadedTemplate } from '@/lib/templates/load';
import type { SiteId } from '@/types/content';
import type { ProjectSection, ProjectSectionType } from '@/types/templates';

const REQUIRED: Record<ProjectSectionType, string[]> = {
  projectHeader: ['list.label', 'list.href'],
  projectPhotos: ['countLabel'],
  projectOverview: ['eyebrow', 'overviewTitle', 'planLabel', 'detailsTitle', 'factLabels.location', 'factLabels.area', 'factLabels.bedrooms', 'factLabels.year', 'factLabels.style', 'factLabels.bathrooms', 'box.title', 'box.text', 'box.primary.label', 'box.primary.href', 'box.secondary.label', 'box.secondary.href', 'box.tour'],
  projectHighlights: ['eyebrow'],
  buildLike: ['eyebrow', 'title', 'quote.label', 'quote.href'],
  projectReviews: [],
  projectCta: ['title', 'text', 'phoneText', 'button.label', 'button.href'],
  relatedProjects: ['eyebrow', 'title', 'text', 'cardLabels.bedroom', 'cardLabels.bedrooms', 'cardLabels.bathroom', 'cardLabels.bathrooms', 'cardLabels.view'],
  projectFaq: ['questions'],
};

type Settings = Record<string, unknown>;
const isSettings = (v: unknown): v is Settings => typeof v === 'object' && v !== null && !Array.isArray(v);
const merge = (base: Settings, changes: Settings = {}): Settings =>
  Object.fromEntries(Object.entries({ ...base, ...changes }).map(([k, v]) => [k, isSettings(base[k]) && isSettings(v) ? merge(base[k], v) : v]));

// live's own Reno pages say a few things otherwise ("renoLive")
const renoLive = { sections: config.reno.sections.map((s) => merge(s, (config.renoLive as Record<string, Settings>)[s.type])) };

const cache = new Map<string, LoadedTemplate<ProjectSection>>();

/** The sections of a site's project pages; `live`: of a page copied again from live */
export function projectPageTemplate(site: SiteId, live: boolean): LoadedTemplate<ProjectSection> {
  const variant = site === 'reno' && live ? 'renoLive' : site;
  let template = cache.get(variant);
  if (!template) {
    template = loadTemplate<ProjectSection>('content/templates/project-page.json', { ...config, renoLive }, variant, REQUIRED, { nevada: site === 'reno' });
    cache.set(variant, template);
  }
  return template;
}
