// The city ad landing pages (content/landing/city-pages.json), checked once: a mistake in the file stops the build.
import list from '@/content/landing/city-pages.json';
import { LINES } from '@/lib/templates/landingPage';
import type { CityLanding, LandingFullHeading } from '@/types/landing';

const FILE = 'content/landing/city-pages.json';
const HEADINGS: LandingFullHeading[] = ['models', 'projects'];

function check(entry: CityLanding): CityLanding {
  const fail = (what: string): never => {
    throw new Error(`${FILE} ${entry.path}: ${what}`);
  };
  if (!/^\/[a-z0-9-]+\/$/.test(entry.path)) fail('the address must look like "/city-name/"');
  if (!/^\d+$/.test(entry.postId)) fail('"postId" must be the WordPress page number');
  for (const field of ['city', 'title', 'description'] as const) if (!entry[field]?.trim()) fail(`"${field}" is empty`);
  if (!entry.areas.length || entry.areas.some((a) => !/^[0-9a-f]{6,8}$/.test(a.id) || !a.name.trim())) fail('every area needs its Elementor id and a name');
  for (const [line, text] of Object.entries(entry.lines)) {
    if (!LINES.includes(line as (typeof LINES)[number])) fail(`"lines.${line}" is not a line a city can change (${LINES.join(', ')})`);
    if (!text?.trim()) fail(`"lines.${line}" is empty: leave it out to use the template's line`);
  }
  const { pills, familyEyebrow, fullHeadingsOnPhone = [], hideBadges = {}, longEstimateForm, shortReasons, ...unknown } = entry.layout;
  if (Object.keys(unknown).length) fail(`unknown layout setting "${Object.keys(unknown)[0]}"`);
  if (pills !== undefined && pills !== true) fail('"layout.pills" is true or left out');
  if (longEstimateForm !== undefined && longEstimateForm !== true) fail('"layout.longEstimateForm" is true or left out');
  if (shortReasons !== undefined && shortReasons !== true) fail('"layout.shortReasons" is true or left out');
  if (familyEyebrow !== undefined && familyEyebrow !== 'phone') fail('"layout.familyEyebrow" is "phone" or left out');
  if (fullHeadingsOnPhone.some((h) => !HEADINGS.includes(h))) fail(`"layout.fullHeadingsOnPhone" lists only ${HEADINGS.join(', ')}`);
  if (!['phone', 'all', undefined].includes(hideBadges.team) || !['phone', undefined].includes(hideBadges.license)) fail('"layout.hideBadges": team is "phone" or "all", license is "phone"');
  return entry;
}

let byPath: Map<string, CityLanding> | undefined;
function landings() {
  if (byPath) return byPath;
  byPath = new Map();
  for (const entry of list as CityLanding[]) {
    if (byPath.has(entry.path)) throw new Error(`${FILE}: ${entry.path} is listed twice`);
    byPath.set(entry.path, check(entry));
  }
  return byPath;
}

export const getLanding = (path: string): CityLanding | undefined => landings().get(path);
export const allLandings = (): CityLanding[] => [...landings().values()];
