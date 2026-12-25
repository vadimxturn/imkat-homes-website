// Every finished project page of the main site (/project/…/) and of /reno/project/…/ in one shape (types/project.ts):
//   content/project-pages/<site>/<slug>.json   its texts and photos, edited in the CMS
//   content/page-copies/projects/…             photo sizes, related cards and classes, as copied from live
// and the projects made in the CMS (lib/data/newEntries.ts).
import { pagePath } from '@/lib/data/validate';
import { projectFiles, type ProjectFile } from '@/lib/data/projectEdits';
import { pageCopies } from '@/lib/data/pageCopies';
import { galleryWith, photoName, sliderWith } from '@/lib/data/photoEdits';
import { BASE, newPageId, newProjects, type NewProject } from '@/lib/data/newEntries';
import { fixProjectCopy } from '@/lib/text/projectCopy';
import { isTakenOff } from '@/lib/takenOff.mjs';
import { nevadaText } from '@/lib/text/nevada';
import type { PagePath, SiteId } from '@/types/content';
import type { ProjectCopy } from '@/types/pageCopy';
import type { Project, ProjectFact } from '@/types/project';
import recaptured from '@/content/wp/recaptured.json';

function fromFiles(e: ProjectFile, copy: ProjectCopy, site: SiteId): Project & { sourceId: string } {
  const p = pagePath(e.path, `content/project-pages ${e.path}`);
  // a page copied again from live (content/wp/recaptured.json) keeps live's text as it is; in the older copies slips are
  // fixed (lib/text/projectCopy.ts). Reno pages also follow the Nevada rules
  const live = p in recaptured;
  const text = live ? (s: string) => s : fixProjectCopy;
  const fix = site === 'reno' ? (s: string) => nevadaText(text(s)) : text;
  const fixText = (s: string) => (s ? fix(s) : undefined);
  const facts: Project['facts'] = {};
  for (const [fact, value] of Object.entries({ location: e.location, area: e.area, bedrooms: e.bedrooms, year: e.yearBuilt, style: e.style, bathrooms: e.bathrooms }) as [ProjectFact, string][])
    if (value) facts[fact] = fix(value);
  const [main, ...others] = e.topPhotos as [{ url: string; alt: string }];
  const changed = copy.slider.thumbs[0]!.src !== main.url;
  return {
    sourceId: copy.id,
    path: p,
    site,
    live,
    heroPhoto: copy.heroPhoto,
    rootClass: copy.rootClass,
    title: fix(e.title),
    photoCount: e.gallery.length,
    mainPhoto: changed ? main.url : undefined,
    cover: galleryWith(copy.cover, others),
    slider: sliderWith(copy.slider, e.topPhotos),
    planCard: copy.planCard,
    facts,
    details: fix(e.details),
    tourHref: e.tourUrl || undefined,
    highlights: {
      title: fixText(e.highlightTitle),
      text: fixText(e.highlightText),
      video: e.videoUrl ? { youtubeUrl: e.videoUrl, ...(e.videoCover && copy.videoCoverId !== undefined && { cover: { id: copy.videoCoverId, src: e.videoCover } }) } : undefined,
      gallery: galleryWith(copy.gallery, e.gallery),
    },
    related: copy.related,
  };
}

let cache: Map<PagePath, Project & { sourceId: string }> | undefined;
function projects() {
  if (cache) return cache;
  cache = new Map();
  for (const site of ['main', 'reno'] as const)
    for (const e of projectFiles(site)) {
      const copy = pageCopies('projects', site).get(e.path);
      if (!copy) throw new Error(`${e.path}: no file in content/page-copies/projects/${site}/ (scripts/extract-copies.mjs)`);
      const project = fromFiles(e, copy, site);
      cache.set(project.path, project);
    }
  for (const p of newProjects().values()) cache.set(p.path, fromCms(p, cache));
  // the homes closest in size take the place of projects taken off the website
  for (const p of cache.values()) {
    const on = p.related.filter((x) => !isTakenOff(x.href));
    if (on.length < p.related.length) p.related = [...on, ...nearest({ path: p.path, site: p.site, area: p.facts.area }, cache, p.related.length - on.length, on.map((x) => x.href))];
  }
  return cache;
}

const NO_SIZE = { width: 1600, height: 1200 }; // the galleries are square grids: the size of a photo changes nothing there
/** The `n` projects of the site closest in size, without the ones taken off the website and those in `have` */
function nearest(p: { path: string; site: SiteId; area?: string }, all: Map<PagePath, Project>, n: number, have: string[] = []): Project['related'] {
  const size = (area: string | undefined) => Number(area?.replace(/\D/g, '')) || 0;
  return [...all.values()]
    .filter((x) => x.site === p.site && x.path !== p.path && !have.includes(x.path) && !isTakenOff(x.path) && x.facts.area && x.facts.bedrooms && x.facts.bathrooms)
    .sort((a, b) => Math.abs(size(a.facts.area) - size(p.area)) - Math.abs(size(b.facts.area) - size(p.area)))
    .slice(0, n)
    .map((x) => {
      const image = { src: x.mainPhoto ?? x.slider.thumbs[0]!.src, alt: x.slider.thumbs[0]!.alt || x.title, loading: 'lazy' as const };
      return { href: x.path, name: x.title, location: x.facts.location ?? '', area: x.facts.area!, bedrooms: Number(x.facts.bedrooms), bathrooms: Number(x.facts.bathrooms), photo: image, hoverPhoto: image, phonePhoto: image };
    });
}
/** A project made in the CMS: its own values in the shared layout, whose settings are those of the base page */
function fromCms(p: NewProject, all: Map<PagePath, Project>): Project & { sourceId: string } {
  const base = all.get(BASE.project[p.site]);
  if (!base) throw new Error(`lib/data/newEntries.ts: BASE names ${BASE.project[p.site]}, which is not a project page`);
  const photo = ({ url, alt }: { url: string; alt: string }) => ({ src: url, alt: alt || p.title });
  const gallery = (settings: string, photos: { url: string; alt: string }[]) => ({
    settings,
    photos: photos.map((x) => ({ id: 0, ...photo(x), ...NO_SIZE, title: photoName(x.url) })),
  });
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
    // the three homes closest in size, as the related projects of a Reno page (the main site chooses them itself)
    related: nearest({ path: p.path, site: p.site, area: p.area }, all, 3),
  };
}

/** The project drawn at this address, if `recordId` is the page record it was read from */
export function getProject(path: string, recordId?: string): Project | undefined {
  const project = projects().get(path as PagePath);
  return project && (recordId === undefined || project.sourceId === recordId) ? project : undefined;
}

export const allProjects = (): Project[] => [...projects().values()];
