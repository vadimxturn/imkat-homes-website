// Every finished project page of the main site (/project/…/) and of /reno/project/…/ in one shape (types/project.ts),
// read from the captured WordPress pages. A page whose HTML is not the shared project layout stays a captured page.
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import { attr, byDataId, decode, inner, plain } from '@/lib/html/elements';
import { pagePath } from '@/lib/data/validate';
import { withProjectEdits } from '@/lib/data/projectEdits';
import { BASE, newPageId, newProjects, type NewProject } from '@/lib/data/newEntries';
import { heroPhoto } from '@/lib/html/projectFields.mjs';
import { readGallery, readImg, readSlider } from '@/lib/data/photos';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { planCardHtml, videoWidget } from '@/lib/render/projectParts';
import { relatedCardsInner, type CardLabels } from '@/lib/render/relatedCards';
import { heroPhotoOf } from '@/lib/data/heroPhoto';
import { fixProjectCopy } from '@/lib/text/projectCopy';
import { nevadaText } from '@/lib/text/nevada';
import type { PageRecord, PagePath, SiteId } from '@/types/content';
import type { PlanCard, Project, ProjectFact, ProjectVideo, RelatedCard } from '@/types/project';
import recaptured from '@/content/wp/recaptured.json';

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
  hero: '0d9131e',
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

// with the values edited in the CMS
const read = (id: string) => withProjectEdits(`wp/html/${id}.html`, fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', `${id}.html`), 'utf8'));
const textOf = (html: string | undefined) => (html === undefined ? undefined : plain(inner(html)) || undefined);

function fromCaptured(p: PagePath, page: PageRecord, site: SiteId): (Project & { sourceId: string }) | undefined {
  const html = read(page.id);
  const rootClass = attr(html.match(/<div\b[^>]*>/)?.[0] ?? '', 'class');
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
  // a page copied again from live (content/wp/recaptured.json) keeps live's text as it is; in the older copies slips are
  // fixed (lib/text/projectCopy.ts). Reno pages also follow the Nevada rules
  const live = p in recaptured;
  const text = live ? (s: string) => s : fixProjectCopy;
  const fix = site === 'reno' ? (s: string) => nevadaText(text(s)) : text;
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
    live,
    heroPhoto: heroPhotoOf(html, PART.hero),
    rootClass,
    title: fix(plain(title)),
    photoCount: Number(count),
    mainPhoto: heroPhoto(html),
    cover: readGallery(cover, PART.coverGallery, `${p} cover`),
    slider: readSlider(inner(slider).trim(), `${p} slider`),
    planCard: readPlanCard(modelCard, `${p} plan card`),
    facts,
    details: fix(plain(inner(details))),
    tourHref: tour.match(/<a\b[^>]*\bhref="([^"]+)"/)?.[1],
    highlights: {
      title: fixText(textOf(byDataId(html, PART.highlightTitle))),
      text: fixText(textOf(byDataId(html, PART.highlightText))),
      video: video ? readVideo(video, `${p} video`) : undefined,
      gallery: readGallery(gallery, PART.gallery, `${p} gallery`),
    },
    related: readRelated(inner(related).trim(), `${p} related cards`),
  };
}

// The video widget's settings hold the YouTube address and the cover photo
function readVideo(widget: string, where: string): ProjectVideo {
  const settings = JSON.parse(decode(attr(widget, 'data-settings') ?? '{}')) as { youtube_url?: string; image_overlay?: { id?: number | ''; url?: string } };
  const { youtube_url: youtubeUrl, image_overlay: cover } = settings;
  if (!youtubeUrl) throw new Error(`${where}: video without its YouTube address`);
  const video: ProjectVideo = { youtubeUrl, ...(typeof cover?.id === 'number' && cover.url && { cover: { id: cover.id, src: cover.url } }) };
  sameMarkup(videoWidget(video), widget, where);
  return video;
}

// The plan card, checked against the captured one with the heading it had there
function readPlanCard(html: string, where: string): PlanCard | undefined {
  if (!html.trim()) return undefined;
  const text = (re: RegExp) => plain(html.match(re)?.[1] ?? '');
  const facts = [...html.matchAll(/<span>\s*<svg[\s\S]*?<\/svg>([\s\S]*?)<\/span>/g)].map((m) => plain(m[1] ?? ''));
  const img = html.match(/<div class="adu-image">\s*(<img\b[^>]*>)/)?.[1] ?? '';
  const loading = attr(img, 'loading');
  const card: PlanCard = {
    href: attr(html.match(/<a\b[^>]*>/)?.[0] ?? '', 'href') ?? '',
    name: text(/<h3>([\s\S]*?)<\/h3>/),
    photo: { src: attr(img, 'src') ?? '', alt: plain(attr(img, 'alt') ?? ''), ...(loading === 'lazy' && { loading }) },
    area: facts[0] ?? '',
    bedrooms: facts[1] ?? '',
    bathrooms: facts[2] ?? '',
  };
  sameMarkup(planCardHtml(card, text(/<div class="adu-project-model-header">([\s\S]*?)<\/div>/)), html, where);
  return card;
}

// How WordPress worded the cards: always "Bedroom" (the template words "2 Bedrooms" properly), for the check only
const WORDPRESS_CARD_WORDS: CardLabels = { bedroom: 'Bedroom', bedrooms: 'Bedroom', bathroom: 'Bathroom', bathrooms: 'Bathrooms', view: 'View project' };

// The related cards: each project's facts are read once from its large card and its photo from the small one; drawing
// both again must give the captured markup
function readRelated(inner: string, where: string): RelatedCard[] {
  const large = [...inner.matchAll(/<div class="project-item">[\s\S]*?<div class="bathroom">[\s\S]*?<\/a>\s*<\/div>\s*<\/div>/g)].map((m) => m[0]);
  const small = [...inner.matchAll(/<div class="project-item-mg">[\s\S]*?<div class="project-meta-mg">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g)].map((m) => m[0]);
  if (large.length !== small.length) throw new Error(`${where}: ${large.length} large cards but ${small.length} small ones`);
  const cards = large.map((card, i): RelatedCard => {
    const p = (cls: string) => plain(card.match(new RegExp(`<div class="${cls}">[\\s\\S]*?<p>([\\s\\S]*?)<\\/p>`))?.[1] ?? '');
    const imgs = card.match(/<img\b[^>]*>/g) ?? [];
    const number = (text: string) => Number(text.match(/^\d+/)?.[0] ?? NaN);
    return {
      href: attr(card.match(/<a\b[^>]*>/)?.[0] ?? '', 'href') ?? '',
      name: plain(card.match(/<h2 class="project-title">([\s\S]*?)<\/h2>/)?.[1] ?? ''),
      location: p('project-location'),
      area: p('project-area'),
      bedrooms: number(p('bedroom')),
      bathrooms: number(p('bathroom')),
      photo: readImg(imgs[0] ?? ''),
      hoverPhoto: readImg(imgs[1] ?? ''),
      phonePhoto: readImg(small[i]!.match(/<img\b[^>]*>/)?.[0] ?? ''),
    };
  });
  sameMarkup(relatedCardsInner(cards, WORDPRESS_CARD_WORDS), inner, where);
  return cards;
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
  for (const p of newProjects().values()) cache.set(p.path, fromCms(p, cache));
  return cache;
}

const NO_SIZE = { width: 1600, height: 1200 }; // the galleries are square grids: the size of a photo changes nothing there
/** A project made in the CMS: its own values in the shared layout, whose settings are those of the base page */
function fromCms(p: NewProject, all: Map<PagePath, Project>): Project & { sourceId: string } {
  const base = all.get(BASE.project[p.site]);
  if (!base) throw new Error(`lib/data/newEntries.ts: BASE names ${BASE.project[p.site]}, which is not a project page`);
  const photo = ({ url, alt }: { url: string; alt: string }) => ({ src: url, alt: alt || p.title });
  const gallery = (settings: string, photos: { url: string; alt: string }[]) => ({
    settings,
    photos: photos.map((x) => ({ id: 0, ...photo(x), ...NO_SIZE, title: decodeURIComponent(x.url.split('/').pop()!.replace(/\.\w+$/, '').replace(/%(?![0-9a-f]{2})/gi, '')) })),
  });
  // the three homes closest in size, as the related projects of a Reno page (the main site chooses them itself)
  const size = (area: string | undefined) => Number(area?.replace(/\D/g, '')) || 0;
  const near = [...all.values()]
    .filter((x) => x.site === p.site && x.path !== p.path && x.facts.area && x.facts.bedrooms && x.facts.bathrooms)
    .sort((a, b) => Math.abs(size(a.facts.area) - size(p.area)) - Math.abs(size(b.facts.area) - size(p.area)))
    .slice(0, 3);
  const youtubeUrl = p.videoUrl;
  return {
    sourceId: newPageId(p.path),
    path: p.path,
    site: p.site,
    live: p.site === 'main', // as the other pages of its site
    rootClass: base.rootClass.replace(/ post-\d+\b/, '').replace(/ project_type-[\w-]+/g, ''),
    title: p.title,
    photoCount: p.gallery.length,
    mainPhoto: p.topPhotos[0]!.url,
    cover: gallery(base.cover.settings, p.topPhotos.slice(1)),
    slider: { slides: p.topPhotos.map(photo), thumbs: p.topPhotos.map(photo) },
    facts: { location: p.location, area: p.area, bedrooms: p.bedrooms, ...(p.yearBuilt && { year: p.yearBuilt }), ...(p.style && { style: p.style }), bathrooms: p.bathrooms },
    details: p.details,
    ...(p.tourUrl && { tourHref: p.tourUrl }),
    highlights: {
      title: p.highlightTitle || undefined,
      text: p.highlightText || undefined,
      ...(youtubeUrl && { video: { youtubeUrl, ...(p.videoCover && { cover: { id: 0, src: p.videoCover } }) } }),
      gallery: gallery(base.highlights.gallery.settings, p.gallery),
    },
    related: near.map((x) => {
      const image = { src: x.mainPhoto ?? x.slider.thumbs[0]!.src, alt: x.slider.thumbs[0]!.alt || x.title, loading: 'lazy' as const };
      return { href: x.path, name: x.title, location: x.facts.location ?? '', area: x.facts.area!, bedrooms: Number(x.facts.bedrooms), bathrooms: Number(x.facts.bathrooms), photo: image, hoverPhoto: image, phonePhoto: image };
    }),
  };
}

/** The project drawn at this address, if `recordId` is the page record it was read from */
export function getProject(path: string, recordId?: string): Project | undefined {
  const project = projects().get(path as PagePath);
  return project && (recordId === undefined || project.sourceId === recordId) ? project : undefined;
}

export const allProjects = (): Project[] => [...projects().values()];
