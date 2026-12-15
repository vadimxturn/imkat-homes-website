// The section list of the city pages, per site (content/templates/city-page.json), checked when it is first read.
import config from '@/content/templates/city-page.json';
import { nevadaText } from '@/lib/text/nevada';
import type { SiteId } from '@/types/content';
import type { CitySection, CitySectionType, PageTemplate } from '@/types/templates';

const FILE = 'content/templates/city-page.json';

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

const at = (value: unknown, path: string): unknown => path.split('.').reduce<unknown>((v, k) => (v && typeof v === 'object' ? (v as Record<string, unknown>)[k] : undefined), value);

function check(section: unknown, where: string): CitySection {
  const type = at(section, 'type') as CitySectionType;
  const required = REQUIRED[type];
  if (!required) throw new Error(`${where}: unknown section type "${String(type)}"`);
  for (const field of required) {
    const value = at(section, field);
    if (typeof value !== 'string' || !value.trim()) throw new Error(`${where} (${type}): "${field}" must be a non-empty text`);
  }
  return section as CitySection;
}

// Reno text must already follow the Nevada copy rules (no Nevada licence claims and so on): a line they would change
// stops the build, so it is corrected in the file instead of on the way out
function nevadaOnly(value: unknown, where: string): void {
  if (typeof value === 'string') {
    if (nevadaText(value) !== value) throw new Error(`${where}: "${value}" breaks the Nevada copy rules (lib/renoCopy.js); write "${nevadaText(value)}"`);
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) nevadaOnly(v, `${where}.${k}`);
  }
}

const cache = new Map<SiteId, PageTemplate<CitySection>>();

export function cityPageTemplate(site: SiteId): PageTemplate<CitySection> {
  const done = cache.get(site);
  if (done) return done;
  const entry = (config as unknown as Record<string, { sections?: unknown[] }>)[site];
  if (!entry?.sections?.length) throw new Error(`${FILE}: no sections for site "${site}"`);
  const template = { sections: entry.sections.map((s, i) => check(s, `${FILE} ${site}.sections[${i}]`)) };
  if (site === 'reno') nevadaOnly(template.sections, `${FILE} reno`);
  cache.set(site, template);
  return template;
}
