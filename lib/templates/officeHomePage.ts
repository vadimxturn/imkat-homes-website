// The section list of the office-site home pages (content/templates/office-home-page.json)
import config from '@/content/templates/office-home-page.json';
import { loadTemplate, type LoadedTemplate } from '@/lib/templates/load';
import type { OfficeHomeSection, OfficeHomeSectionType } from '@/types/templates';

const REQUIRED: Record<OfficeHomeSectionType, string[]> = {
  officeBlock: ['section'],
  officeOffer: ['name', 'button.href'],
  officeAreas: ['eyebrow', 'search', 'count', 'empty.text', 'empty.link.label', 'empty.link.href', 'empty.after', 'more'],
  officeFaq: ['eyebrow', 'help.title', 'help.text', 'help.link.label', 'help.link.href'],
};

let cache: LoadedTemplate<OfficeHomeSection> | undefined;
export const officeHomePageTemplate = (): LoadedTemplate<OfficeHomeSection> =>
  (cache ??= loadTemplate<OfficeHomeSection>('content/templates/office-home-page.json', config, 'main', REQUIRED));
