// The blocks every city landing page shares, cut from content/landing/templates/city-lp.html (the Stockton page as
// WordPress drew it). Lines a city may word its own way become {{MARKERS}}; the city's layout choices
// (content/landing/city-pages.json "layout") are applied to its copy of a block here, by Elementor element.
// shortcut: these blocks are captured Elementor HTML; convert each to components when its text should be editable in
// the CMS.
import fs from 'node:fs';
import path from 'node:path';
import pills from '@/content/landing/templates/pill-labels.json';
import { homeReviews } from '@/lib/reviews';
import type { CityLanding } from '@/types/landing';
import type { LandingBlockSection } from '@/types/templates';

const FILE = 'content/landing/templates/city-lp.html';
type Block = LandingBlockSection['block'];

// the template's blocks in page order, by Elementor id; hero and areas are components (components/sections/landing/)
const ORDER: [Block | 'hero' | 'areas', string][] = [
  ['hero', '6d0b923c'], ['proof', '63dead59'], ['calculator', '59abc150'], ['family', '681ad366'], ['reasons', '5a44d519'],
  ['models', '7524d024'], ['whyImkat', '5a185534'], ['projects', 'cf2846c'], ['process', '1a532647'], ['financing', '7492f9ab'],
  ['reviews', '5f425da4'], ['areas', '1effa1d4'], ['faq', '1d19aa0f'], ['estimate', '2b0e2e30'],
];
// the template's wording of the lines a city may change, and how often each block holds it
const MARKERS: { block: Block; captured: string; marker: string; count: number }[] = [
  { block: 'family', captured: 'is a CA family business', marker: '{{FAMILY}}', count: 2 },
  { block: 'family', captured: '<p>Local team</p>', marker: '<p>{{LOCAL_TEAM}}</p>', count: 1 },
  { block: 'reasons', captured: '{{CITY}}', marker: '{{CITY}}', count: 1 },
  { block: 'projects', captured: 'Every IMKAT project reflects craftsmanship, trust, and long-term value.', marker: '{{PROJECTS_TEXT}}', count: 1 },
  { block: 'reviews', captured: '{{REVIEWS}}', marker: '{{REVIEWS}}', count: 1 },
];
const SHORT_FORM = 'eyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D';
const LONG_FORM = 'eyJpZCI6ICIzMDg1MiIsICJ0b2dnbGUiOiBmYWxzZX0=';
// elements the layout settings show, hide or swap
const EL = { badgeTeam: '3928e712', badgeLicense: '1df11694', familyEyebrow: '6833e464', modelsWide: '6517606', modelsPhone: '6a8f82c0', projectsWide: '437896cf', projectsPhone: '2bf564b3' };
const PILL: Partial<Record<Block, string>> = { models: 'aa407cf', projects: '9876807', reviews: '7a80c72' };

interface Fragments {
  blocks: Record<Block, string>;
  /** The hero as captured, for finding its background photo (components/WpPage.tsx) */
  hero: string;
}
let cache: Fragments | undefined;

function fragments(): Fragments {
  if (cache) return cache;
  const html = fs.readFileSync(path.join(process.cwd(), FILE), 'utf8');
  const fail = (what: string) => new Error(`lib/data/landingFragments.ts: ${what} in ${FILE}`);
  // the root's children: sections and divs at depth 1
  const tag = /<(\/?)(section|div)\b[^>]*>/g;
  const top: string[] = [];
  let depth = 0;
  let start = 0;
  let end = 0;
  for (let m; (m = tag.exec(html)); ) {
    if (!m[1]) {
      if (depth === 1) start = m.index;
      depth++;
    } else {
      depth--;
      if (depth === 1) top.push(html.slice(start, (end = tag.lastIndex)));
    }
  }
  if (top.length !== ORDER.length) throw fail(`${top.length} blocks instead of ${ORDER.length}`);
  const blocks = {} as Record<Block, string>;
  let hero = '';
  ORDER.forEach(([name, id], i) => {
    if (!top[i]!.slice(0, 300).includes(`data-id="${id}"`)) throw fail(`no ${name} block (${id}) where it belongs`);
    if (name === 'hero') hero = top[i]!;
    else if (name !== 'areas') blocks[name] = top[i]!;
  });
  for (const { block, captured, marker, count } of MARKERS) {
    const found = blocks[block].split(captured).length - 1;
    if (found !== count) throw fail(`"${captured}" ${found} times in the ${block} block, not ${count}`);
    blocks[block] = blocks[block].split(captured).join(marker);
  }
  for (const [name, block] of Object.entries(blocks)) {
    const left = block.match(/\{\{[A-Z_]+\}\}/g)?.filter((m) => !MARKERS.some((x) => x.block === name && x.marker.includes(m)));
    if (left?.length) throw fail(`${left[0]} in the ${name} block`);
  }
  if (!blocks.process.includes(SHORT_FORM)) throw fail('no estimate button in the process block');
  for (const [block, id] of Object.entries(PILL)) if (!blocks[block as Block].includes(`elementor-element-${id} `)) throw fail(`no ${block} label (${id})`);
  // after the last block: the template's inline scripts
  const rest = html.slice(end, html.lastIndexOf('</div>'));
  blocks.scripts = rest;
  if (!/^\s*(<script type="text\/imkat-inline">[\s\S]*?<\/script>\s*)+$/.test(rest)) throw fail('something other than scripts after the last block');
  cache = { blocks, hero };
  return cache;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Show or hide an element on this city's page, as its live page does
function classes(html: string, id: string, { add = [], remove = [] }: { add?: string[]; remove?: string[] }): string {
  const re = new RegExp(`class="(elementor-element elementor-element-${id} [^"]*)"`);
  if (!re.test(html)) throw new Error(`lib/data/landingFragments.ts: no element ${id} in ${FILE}`);
  return html.replace(re, (_, c: string) => `class="${[...c.split(' ').filter((x) => !remove.includes(x)), ...add].join(' ')}"`);
}

/** One shared block as this city shows it, with its lines filled and its layout applied */
export function landingBlock(block: Block, entry: CityLanding, line: (name: 'family' | 'localTeam' | 'projectsText') => string): string {
  let html = fragments().blocks[block];
  const { layout } = entry;
  if (block === 'proof') {
    if (layout.hideBadges?.team) html = classes(html, EL.badgeTeam, { add: layout.hideBadges.team === 'all' ? ['elementor-hidden-desktop', 'elementor-hidden-tablet', 'elementor-hidden-mobile'] : ['elementor-hidden-mobile'] });
    if (layout.hideBadges?.license) html = classes(html, EL.badgeLicense, { add: ['elementor-hidden-mobile'] });
  }
  if (block === 'family' && layout.familyEyebrow === 'phone') html = classes(html, EL.familyEyebrow, { add: ['elementor-hidden-desktop', 'elementor-hidden-tablet'] });
  for (const heading of layout.fullHeadingsOnPhone ?? []) {
    if (block !== heading) continue;
    html = classes(html, heading === 'models' ? EL.modelsWide : EL.projectsWide, { remove: ['elementor-hidden-mobile'] });
    html = classes(html, heading === 'models' ? EL.modelsPhone : EL.projectsPhone, { add: ['elementor-hidden-mobile'] });
  }
  const pill = PILL[block];
  if (pill && layout.pills) {
    html = html.replace(new RegExp(`<div class="elementor-element elementor-element-${pill} [\\s\\S]*?</div>\\s*</div>\\n?`), () => (pills as Record<string, string>)[pill]!);
  }
  if (block === 'reasons' && layout.shortReasons) html = html.replace('{{CITY}} homeowners ', '{{CITY}} ');
  if (block === 'process' && layout.longEstimateForm) html = html.replace(SHORT_FORM, LONG_FORM);
  return html
    .replaceAll('{{CITY}}', () => esc(entry.city))
    .replaceAll('{{FAMILY}}', () => esc(line('family')))
    .replaceAll('{{LOCAL_TEAM}}', () => esc(line('localTeam')))
    .replaceAll('{{PROJECTS_TEXT}}', () => esc(line('projectsText')))
    .replaceAll('{{REVIEWS}}', homeReviews);
}

/** The page root's opening and the hero as captured, for finding the hero's background photo */
export const landingHeroSource = (entry: CityLanding): string => `<div class="elementor elementor-${entry.postId}">${fragments().hero}</div>`;
