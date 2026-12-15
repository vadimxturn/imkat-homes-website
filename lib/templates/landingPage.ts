// The section list of the city ad landing pages (content/templates/landing-page.json), with the template wording of
// the lines a city may word its own way.
import config from '@/content/templates/landing-page.json';
import { loadTemplate, type LoadedTemplate } from '@/lib/templates/load';
import type { LandingLine } from '@/types/landing';
import type { LandingSection, LandingSectionType } from '@/types/templates';

const FILE = 'content/templates/landing-page.json';
const REQUIRED: Record<LandingSectionType, string[]> = {
  landingHero: ['eyebrow', 'title', 'text', 'phoneText', 'button.label', 'button.href', 'note', 'rating', 'license', 'bbb'],
  landingAreas: ['eyebrow', 'titleAccent', 'button.label', 'button.href'],
  landingBlock: ['block'],
};
export const LINES: LandingLine[] = ['team', 'family', 'localTeam', 'projectsText', 'areasTitle', 'areasText'];

let cache: (LoadedTemplate<LandingSection> & { lines: Record<LandingLine, string> }) | undefined;

export function landingPageTemplate() {
  if (cache) return cache;
  const lines = config.main.lines as Record<string, unknown>;
  for (const line of LINES) if (typeof lines[line] !== 'string' || !(lines[line] as string).trim()) throw new Error(`${FILE}: main.lines.${line} must be a non-empty text`);
  for (const key of Object.keys(lines)) if (!LINES.includes(key as LandingLine)) throw new Error(`${FILE}: main.lines.${key} is not a line a city can change`);
  cache = { ...loadTemplate<LandingSection>(FILE, config, 'main', REQUIRED), lines: lines as Record<LandingLine, string> };
  return cache;
}
