// The office-site home pages: the main home page (content/wp/html/home.html, session A's) in each office's words
// (lib/localSites.js), cut into its top-level blocks, and the office's own offer, areas and questions from
// content/franchises/<site>.json. A block that is not where the list below expects it stops the build, so a new home page
// block is added here and in content/templates/office-home-page.json.
// shortcut: the blocks are captured HTML with text swaps; convert them to components with the main home page.
import { officeHome } from '@/lib/localSites';
import type { OfficeHome } from '@/types/officeHome';
import type { PagePath } from '@/types/content';
import type { OfficeBlockSection } from '@/types/templates';

type Block = OfficeBlockSection['block'] | 'areas' | 'faq';
// each block of home.html in page order, by a mark in its opening tag
const ORDER: [Block, string][] = [
  ['hero', 'data-id="dc2dd93"'], ['types', 'data-id="77583d7"'], ['backyard', 'data-id="77a1ba6"'], ['models', 'data-id="ed9fcfb"'],
  ['calculator', 'data-id="12177f9"'], ['reviews', 'class="imk-rev"'], ['benefits', 'data-id="6e2c9c1e"'], ['openHouse', 'class="imk-oh"'],
  ['projects', 'data-id="586a366"'], ['interior', 'class="imk-int"'], ['process', 'data-id="5efc5b7"'], ['financing', 'class="imk-fin"'],
  ['areas', 'class="imk-areas"'], ['blog', 'data-id="644a80e"'], ['faq', 'class="imk-faq"'],
];

function blocksOf(html: string, where: string): Record<string, string> {
  const tag = /<(\/?)(section|div)\b[^>]*>/g;
  const top: string[] = [];
  let depth = 0;
  let start = 0;
  for (let m; (m = tag.exec(html)); ) {
    if (!m[1]) {
      if (depth === 1) start = m.index;
      depth++;
    } else {
      depth--;
      if (depth === 1) top.push(html.slice(start, tag.lastIndex));
    }
  }
  if (top.length !== ORDER.length) throw new Error(`lib/data/officeHomes.ts: ${where} has ${top.length} blocks, not ${ORDER.length} (content/wp/html/home.html changed?)`);
  return Object.fromEntries(
    ORDER.map(([name, mark], i) => {
      if (!top[i]!.slice(0, 400).includes(mark)) throw new Error(`lib/data/officeHomes.ts: block ${i + 1} of ${where} is not the ${name} block (${mark})`);
      return [name, top[i]!];
    }),
  );
}

const cache = new Map<string, OfficeHome | null>();

export function getOfficeHome(path: string): OfficeHome | undefined {
  if (!cache.has(path)) {
    const home = officeHome(path) as { key: string; spec: Record<string, unknown>; html: string; localize: (html: string) => string } | undefined;
    if (!home) cache.set(path, null);
    else {
      const spec = home.spec as unknown as Omit<OfficeHome, 'path' | 'key' | 'blocks' | 'localize'>;
      const file = `content/franchises/${home.key}.json ${path}`;
      if (!spec.offer?.title || !spec.offer.text || !spec.offer.cta) throw new Error(`${file}: the offer needs a title, text and cta`);
      if (!spec.areasHead?.title || !spec.areasHead.text || !spec.cities?.length) throw new Error(`${file}: needs "areasHead" (title, text) and "cities"`);
      if (!spec.faqHead?.title || !spec.faqHead.text || !spec.faq?.length) throw new Error(`${file}: needs "faqHead" (title, text) and "faq"`);
      cache.set(path, { ...spec, path: path as PagePath, key: home.key, blocks: blocksOf(home.html, file), localize: home.localize });
    }
  }
  return cache.get(path) ?? undefined;
}

/** The page root's opening and the hero, for finding the hero's background photo (components/WpPage.tsx) */
export const officeHeroSource = (path: string): string => `<div class="elementor elementor-8">${getOfficeHome(path)!.blocks.hero}</div>`;
