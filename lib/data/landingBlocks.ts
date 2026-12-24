// The blocks every city landing page shares (content/landing/shared-blocks.json), as one city shows them: its own lines
// in the {places} of the text, and its layout choices (content/landing/city-pages.json "layout") applied by Elementor id.
import shared from '@/content/landing/shared-blocks.json';
import { withoutTakenOff } from '@/lib/data/takenOff';
import { esc } from '@/lib/render/cityWidgets';
import type { CityLanding } from '@/types/landing';
import type { LandingBlocks } from '@/types/landingBlocks';

type Line = 'family' | 'localTeam' | 'projectsText';
// the long estimate form (popup 30852) in place of the short one
const LONG_FORM = '#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6ICIzMDg1MiIsICJ0b2dnbGUiOiBmYWxzZX0=';
const PLACE = /\{(city|family|localTeam|projectsText)\}/g;

/** Every text of a block with the city's words filled in */
function filled<T>(value: T, words: Record<string, string>): T {
  if (typeof value === 'string') return value.replace(PLACE, (_, name: string) => words[name]!) as T;
  if (Array.isArray(value)) return value.map((v) => filled(v, words)) as T;
  return value && typeof value === 'object' ? (Object.fromEntries(Object.entries(value).map(([k, v]) => [k, filled(v, words)])) as T) : value;
}

const cache = new Map<string, LandingBlocks>();

export function landingBlocks(entry: CityLanding, line: (name: Line) => string): LandingBlocks {
  const known = cache.get(entry.path);
  if (known) return known;
  const { layout } = entry;
  const { scripts, ...texts } = withoutTakenOff(shared as unknown as LandingBlocks, 'main');
  const words = { city: esc(entry.city), family: esc(line('family')), localTeam: esc(line('localTeam')), projectsText: esc(line('projectsText')) };
  const blocks: LandingBlocks = { ...filled(texts, words), scripts };
  if (!layout.pills) for (const name of ['models', 'projects', 'reviews'] as const) delete blocks[name].pill;
  if (layout.shortReasons) blocks.reasons.title2.html = blocks.reasons.title2.html.replace(`${words.city} homeowners `, `${words.city} `);
  if (layout.longEstimateForm) blocks.process.button.href = LONG_FORM;
  cache.set(entry.path, blocks);
  return blocks;
}

const HEADING = 'elementor-widget elementor-widget-heading';
const BADGE = 'e-con-full ikl-hug e-flex e-con e-child';
const NOT_ON_PHONES = 'elementor-hidden-mobile';
const HIDDEN = { phone: NOT_ON_PHONES, all: `elementor-hidden-desktop elementor-hidden-tablet ${NOT_ON_PHONES}` };
const FULL_HEADING = { models: ['6517606', '6a8f82c0'], projects: ['437896cf', '2bf564b3'] } as const;

/** The classes of the parts this city's page shows or hides otherwise than the others, by Elementor id */
export function landingClasses({ layout }: CityLanding): Record<string, string> {
  const out: Record<string, string> = {};
  if (layout.hideBadges?.team) out['3928e712'] = `${BADGE} ${HIDDEN[layout.hideBadges.team]}`;
  if (layout.hideBadges?.license) out['1df11694'] = `${BADGE} ${HIDDEN[layout.hideBadges.license]}`;
  if (layout.familyEyebrow === 'phone') out['6833e464'] = `elementor-widget__width-auto ikl-eyebrow ${HEADING} elementor-hidden-desktop elementor-hidden-tablet`;
  for (const name of layout.fullHeadingsOnPhone ?? []) {
    const [wide, phone] = FULL_HEADING[name];
    out[wide] = `elementor-widget__width-inherit ${HEADING}`;
    out[phone] = `elementor-widget__width-inherit elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen ${HEADING} ${NOT_ON_PHONES}`;
  }
  return out;
}

/** The page root and the hero (components/sections/landing/LandingHero.tsx) by their classes, for finding the hero's
 *  background photo in the page's styles */
export const landingHeroSource = (entry: CityLanding): string =>
  `<div class="elementor elementor-${entry.postId}"><section class="elementor-element elementor-element-6d0b923c e-con-full ikl-hero e-flex e-con e-parent" data-id="6d0b923c"></section></div>`;
