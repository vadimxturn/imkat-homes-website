// The office-site home pages: the main home page's sections (content/live-pages/home/home.json) in each office's words
// ("text" in content/franchises/<site>.json: a line of the main page -> the office's), and the office's own offer, areas
// and questions. A change of the main home page in the CMS shows on the office home pages too.
import { getLivePage } from '@/lib/data/livePages';
import { ContentError } from '@/lib/data/validate';
import { officeHome } from '@/lib/localSites';
import { officeSites } from '@/lib/franchises.mjs';
import { arizonaCopyDeep } from '@/lib/text/arizona.mjs';
import { decode } from '@/lib/html/elements';
import { esc } from '@/lib/render/cityWidgets';
import type { CalculatorData } from '@/types/cityPageWidgets';
import type { LivePage } from '@/types/livePage';
import type { OfficeHome } from '@/types/officeHome';
import type { PagePath } from '@/types/content';

type OfficeText = Record<string, string | string[]>;

// the figures the page script counts up to; an office with its own figure shows it as written
const COUNTED = ['$2,500', '+25–35%', '1,200'];
const plain = (s: string) => decode(s).replace(/\s+/g, ' ').trim();
const TAGS = /(<(?:script|style|svg)\b[\s\S]*?<\/(?:script|style|svg)>|<[^>]+>)/;
const GONE = '<!--gone-->';

/** The sections with the office's lines in place of the main page's; an empty line takes its paragraph or list row away */
function inOfficeWords(sections: LivePage['sections'], order: string[], text: OfficeText, where: string): LivePage['sections'] {
  const times: Record<string, number> = {};
  const line = (key: string): string => {
    times[key] = (times[key] ?? -1) + 1;
    const own = text[key]!;
    return Array.isArray(own) ? (own[Math.min(times[key]!, own.length - 1)] ?? '') : own;
  };
  // the client's own sections and the reviews hold plain text next to HTML; everywhere else a line is HTML
  const swap = (value: string, html: boolean): string => {
    const parts = value.split(TAGS);
    if (parts.length === 1) return plain(value) in text ? (html ? esc(line(plain(value))) : line(plain(value))) : value;
    return parts
      .map((part, i) => {
        const key = plain(part);
        if (i % 2 || !key || !(key in text)) return part;
        const own = line(key);
        return own ? part.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a: string, b: string) => a + esc(own) + b) : GONE;
      })
      .join('')
      .replace(/<(li|p|h[1-6])\b[^>]*>(?:(?!<\/?\1\b)[\s\S])*?<\/\1>/g, (el) => (el.includes(GONE) && !plain(el.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, '')) ? '' : el))
      .replaceAll(GONE, '');
  };
  const walk = (value: unknown, html: boolean): unknown => {
    if (typeof value === 'string') return swap(value, html);
    if (Array.isArray(value)) return value.map((v) => walk(v, html));
    if (!value || typeof value !== 'object') return value;
    const out = Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v, html)]));
    return 'tag' in value && 'html' in value && COUNTED.includes(value.html as string) && value.html !== out.html ? { ...out, still: true } : out;
  };
  const out = Object.fromEntries(order.map((name) => [name, walk(sections[name], !/^(client\/|reviewsWall$)/.test(name))]));
  for (const key of Object.keys(text)) if (!(key in times)) console.warn(`${where}: the main home page no longer contains "${key.slice(0, 70)}"`);
  return out;
}

const cache = new Map<string, OfficeHome | null>();

export function getOfficeHome(path: string): OfficeHome | undefined {
  if (!cache.has(path)) {
    const home = officeHome(path) as { key: string; county?: string; spec: Record<string, unknown>; localize: (html: string) => string } | undefined;
    if (!home) cache.set(path, null);
    else {
      const spec = home.spec as unknown as Omit<OfficeHome, 'path' | 'key' | 'page' | 'localize'> & { text?: OfficeText };
      const file = `content/franchises/${home.key}.json ${path}`;
      if (!spec.offer?.title || !spec.offer.text || !spec.offer.cta) throw new Error(`${file}: the offer needs a title, text and cta`);
      if (!spec.areasHead?.title || !spec.areasHead.text || !spec.cities?.length) throw new Error(`${file}: needs "areasHead" (title, text) and "cities"`);
      if (!spec.faqHead?.title || !spec.faqHead.text || !spec.faq?.length) throw new Error(`${file}: needs "faqHead" (title, text) and "faq"`);
      const main = getLivePage('/');
      if (!main) throw new ContentError('content/live-pages/home/home.json: the office home pages are drawn from it');
      const words = inOfficeWords(main.sections, main.order, spec.text ?? {}, file);
      // an office in Arizona (Phoenix): the shared lines that only fit California in Arizona words
      const sections = officeSites.find((o: { site: string; state?: string }) => o.site === home.key)?.state === 'AZ' ? (arizonaCopyDeep(words) as typeof words) : words;
      // the calculator opens on the office's county
      const costs = sections.financeCalculator as { calculator: CalculatorData } | undefined;
      if (costs && home.county && costs.calculator.counties.includes(home.county)) costs.calculator.county = home.county;
      cache.set(path, { ...spec, path: path as PagePath, key: home.key, page: { ...main, sections }, localize: home.localize });
    }
  }
  return cache.get(path) ?? undefined;
}

/** The page root and the hero's slides, for finding the hero photo (components/WpPage.tsx) */
export const officeHeroSource = (path: string): string => `<div class="elementor elementor-8">${(getOfficeHome(path)!.page.sections.hero as { html: string }).html}</div>`;
