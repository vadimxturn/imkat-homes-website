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
  buildLike: ['eyebrow', 'title', 'quote.label', 'quote.href', 'plans.label', 'plans.href', 'planLink', 'note'],
  projectReviews: [],
  projectCta: ['title', 'text', 'phoneText', 'button.label', 'button.href'],
  relatedProjects: ['eyebrow', 'title', 'text', 'cardLabels.bedroom', 'cardLabels.bedrooms', 'cardLabels.bathroom', 'cardLabels.bathrooms', 'cardLabels.view'],
  projectFaq: [],
};

const cache = new Map<SiteId, LoadedTemplate<ProjectSection>>();

export function projectPageTemplate(site: SiteId): LoadedTemplate<ProjectSection> {
  let template = cache.get(site);
  if (!template) {
    template = loadTemplate<ProjectSection>('content/templates/project-page.json', config, site, REQUIRED, { nevada: site === 'reno' });
    if (!template.sharedFrom) throw new Error(`content/templates/project-page.json: "${site}" names no "sharedFrom" project`);
    cache.set(site, template);
  }
  return template;
}
