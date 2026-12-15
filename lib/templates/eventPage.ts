// The section list of the event pages, per site (content/templates/event-page.json).
import config from '@/content/templates/event-page.json';
import { loadTemplate, type LoadedTemplate } from '@/lib/templates/load';
import type { SiteId } from '@/types/content';
import type { EventSection, EventSectionType } from '@/types/templates';

const REQUIRED: Record<EventSectionType, string[]> = {
  eventDetails: ['eyebrow', 'pastEyebrow', 'reserve.title', 'reserve.text', 'reserve.formName', 'reserve.submit', 'reserve.fine', 'headings.about', 'headings.learn', 'headings.host', 'headings.map', 'bar.label', 'bar.price'],
  eventShared: [],
};

const cache = new Map<SiteId, LoadedTemplate<EventSection>>();

export function eventPageTemplate(site: SiteId): LoadedTemplate<EventSection> {
  let template = cache.get(site);
  if (!template) {
    template = loadTemplate<EventSection>('content/templates/event-page.json', config, site, REQUIRED, { nevada: site === 'reno' });
    if (!template.sharedFrom) throw new Error(`content/templates/event-page.json: "${site}" names no "sharedFrom" event`);
    for (const section of template.sections) {
      if (section.type !== 'eventDetails') continue;
      section.reserve.fields.forEach((field, i) => {
        for (const key of ['key', 'label', 'placeholder', 'type', 'autocomplete'] as const) {
          if (typeof field[key] !== 'string' || !field[key].trim()) throw new Error(`content/templates/event-page.json ${site} reserve.fields[${i}]: "${key}" must be a non-empty text`);
        }
        if (!/^[a-z_]+$/.test(field.key)) throw new Error(`content/templates/event-page.json ${site} reserve.fields[${i}]: key "${field.key}" may hold only a-z and _`);
      });
    }
    cache.set(site, template);
  }
  return template;
}
