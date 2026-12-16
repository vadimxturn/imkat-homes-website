// Every finished project page of the main site (/project/…/) and of /reno/project/…/ in one shape (types/project.ts),
// read from the captured WordPress pages. A page whose HTML is not the shared project layout stays a captured page.
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import { attr, byDataId, inner, plain } from '@/lib/html/elements';
import { pagePath } from '@/lib/data/validate';
import { readGallery, readSlider } from '@/lib/data/photos';
import { fixProjectCopy } from '@/lib/buyerPages';
import { nevadaText } from '@/lib/text/nevada';
import type { PageRecord, PagePath, SiteId } from '@/types/content';
import type { Project, ProjectFact } from '@/types/project';

// Elementor ids of the parts of the project layout (WordPress template 7233)
const PART = {
  title: '3b77106',
  coverGallery: 'ce1fb7e',
  count: '39fb976',
  slider: 'b2f6e89',
  modelCard: 'f4dd283',
  details: '86b0435',
  tour: '08f5ffc',
  highlightTitle: 'b8c3446',
  highlightText: 'e36d7ab',
  video: '0f8b416',
  gallery: '8cf8557',
  related: '45c9319',
  renoReviews: '1b1e03d',
} as const;
export const FACT_VALUE: Record<ProjectFact, string> = {
  location: '98cd508',
  area: 'eb56a7e',
  bedrooms: '8b58e6d',
  year: '27e7683',
  style: '94266c2',
  bathrooms: '337637a',
};
const LAYOUT = 'elementor-7233';
const IS_PROJECT = /^(\/reno)?\/project\/[a-z0-9-]+\/$/;

const read = (id: string) => fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', `${id}.html`), 'utf8');
const textOf = (html: string | undefined) => (html === undefined ? undefined : plain(inner(html)) || undefined);

function fromCaptured(p: PagePath, page: PageRecord, site: SiteId): (Project & { sourceId: string }) | undefined {
  const html = read(page.id);
  const rootClass = attr(html.match(/^\s*<div\b[^>]*>/)?.[0] ?? '', 'class');
  const title = byDataId(html, PART.title)?.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  const cover = byDataId(html, PART.coverGallery);
  const count = textOf(byDataId(html, PART.count))?.match(/VIEW ALL (\d+) PHOTOS/)?.[1];
  const slider = byDataId(html, PART.slider);
  const modelCard = byDataId(html, PART.modelCard)?.match(/<div class="elementor-shortcode">([\s\S]*)<\/div>\s*<\/div>$/)?.[1];
  const details = byDataId(html, PART.details);
  const tour = byDataId(html, PART.tour);
  const gallery = byDataId(html, PART.gallery);
  const related = byDataId(html, PART.related);
  if (!rootClass?.includes(LAYOUT) || !title || !cover || !count || !slider || modelCard === undefined || !details || !tour || !gallery || !related) return undefined;
  // the main site fixes slips in the captured copy (lib/buyerPages.js); Reno pages also follow the Nevada rules
  const fix = site === 'reno' ? (s: string) => nevadaText(fixProjectCopy(s)) : fixProjectCopy;
  const fixText = (s: string | undefined) => (s === undefined ? undefined : fix(s));
  const facts: Project['facts'] = {};
  for (const [fact, id] of Object.entries(FACT_VALUE) as [ProjectFact, string][]) {
    const value = textOf(byDataId(html, id));
    if (value !== undefined) facts[fact] = fix(value);
  }
  const video = byDataId(html, PART.video);
  return {
    sourceId: page.id,
    path: p,
    site,
    rootClass,
    title: fix(plain(title)),
    photoCount: Number(count),
    cover: readGallery(cover, PART.coverGallery, `${p} cover`),
    slider: readSlider(inner(slider).trim(), `${p} slider`),
    modelCardHtml: modelCard.trim(),
    facts,
    details: fix(plain(inner(details))),
    tourHref: tour.match(/<a\b[^>]*\bhref="([^"]+)"/)?.[1],
    highlights: {
      title: fixText(textOf(byDataId(html, PART.highlightTitle))),
      text: fixText(textOf(byDataId(html, PART.highlightText))),
      videoHtml: video,
      gallery: readGallery(gallery, PART.gallery, `${p} gallery`),
    },
    relatedHtml: inner(related).trim(),
    reviewsHtml: site === 'reno' ? byDataId(html, PART.renoReviews) : undefined,
  };
}

let cache: Map<PagePath, Project & { sourceId: string }> | undefined;
function projects() {
  if (cache) return cache;
  cache = new Map();
  const captured: [Record<string, PageRecord>, SiteId][] = [
    [mainPages as Record<string, PageRecord>, 'main'],
    [renoPages as Record<string, PageRecord>, 'reno'],
  ];
  for (const [pages, site] of captured) {
    for (const [p, page] of Object.entries(pages)) {
      if (!IS_PROJECT.test(p)) continue;
      const project = fromCaptured(pagePath(p, `content/wp/pages ${p}`), page, site);
      if (project) cache.set(project.path, project);
    }
  }
  return cache;
}

/** The project drawn at this address, if `recordId` is the page record it was read from */
export function getProject(path: string, recordId?: string): Project | undefined {
  const project = projects().get(path as PagePath);
  return project && (recordId === undefined || project.sourceId === recordId) ? project : undefined;
}

export const allProjects = (): Project[] => [...projects().values()];
