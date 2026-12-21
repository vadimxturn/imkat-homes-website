// Project pages: content/project-pages/<main|reno>/<slug>.json, one file per project (scripts/extract-project-pages.mjs
// writes them from the stored pages, lib/data/projectEdits.ts puts them into the site).
import { same } from '../cityPages/convert';
import { listItemFromEdit } from './cmsLists';

export const PROJECTS_DIR = 'content/project-pages';
export const PROJECT_SITES = ['main', 'reno'] as const;
export const projectFile = (site: string, slug: string) => `${PROJECTS_DIR}/${site}/${slug}.json`;

type Obj = Record<string, any>;
type Photo = { url?: string | null; alt?: string | null };
/** Value in the file: field in the CMS, and its name for an editor */
const TEXTS: Record<string, [field: string, label: string]> = {
  title: ['title', 'Title'], location: ['location', 'Location'], area: ['area', 'Area'], bedrooms: ['bedrooms', 'Bedrooms'], bathrooms: ['bathrooms', 'Bathrooms'],
  yearBuilt: ['yearBuilt', 'Year built'], style: ['style', 'Style'], details: ['descriptionHtml', 'Project details'], highlightTitle: ['highlightTitle', 'Highlight title'],
  highlightText: ['highlightsHtml', 'Highlight text'], tourUrl: ['tour3dUrl', '3D tour link'], videoUrl: ['videoUrl', 'Video'], videoCover: ['videoCover', 'Video cover photo'],
};
const PHOTOS: Record<string, string> = { topPhotos: 'featuredPhotos', gallery: 'gallery' };

export function projectFromFile(site: 'main' | 'reno', file: string, source: string) {
  const e = JSON.parse(source) as Obj;
  const slug = file.split('/').pop()!.replace(/\.json$/, '');
  return {
    key: `${site}:${slug}`, site, slug, wpPath: e.path as string,
    ...(Object.fromEntries(Object.entries(TEXTS).map(([k, [field]]) => [field, e[k] ?? ''])) as Record<string, string>),
    title: e.title as string,
    featuredPhotos: e.topPhotos as Photo[],
    gallery: e.gallery as Photo[],
  };
}

export function projectFileFromEdit(source: string, edit: Obj): { text: string; changed: boolean } {
  const orig = JSON.parse(source) as Obj;
  const next = listItemFromEdit(orig, Object.fromEntries(Object.entries(TEXTS).map(([k, [field]]) => [k, typeof edit[field] === 'string' ? edit[field].trim() : edit[field]])), Object.keys(TEXTS));
  for (const [k, field] of Object.entries(PHOTOS)) {
    const list = ((edit[field] ?? []) as Photo[]).map((p) => ({ url: p.url ?? '', alt: p.alt ?? '' }));
    if (!same(list, orig[k])) next[k] = list;
  }
  if (JSON.stringify(next) === JSON.stringify(orig)) return { text: source, changed: false };
  return { text: JSON.stringify(next, null, 2) + '\n', changed: true };
}

/** Why these values cannot be published, or null */
export function projectProblem(source: string, text: string): string | null {
  const was = JSON.parse(source) as Obj;
  const now = JSON.parse(text) as Obj;
  for (const [k, [, label]] of Object.entries(TEXTS)) {
    if (k === 'tourUrl') continue; // the button is hidden without a link
    if (was[k] && !now[k]) return `${label} cannot be empty.`;
    if (!was[k] && now[k]) return `This page has no place for "${label}": leave it empty.`;
  }
  for (const k of ['tourUrl', 'videoUrl', 'videoCover']) if (now[k] && now[k] !== was[k] && !/^https:\/\/[^\s"<>()]+$/.test(now[k])) return `${TEXTS[k]![1]} must be a web address starting with https://`;
  for (const [k, label] of [['topPhotos', 'Top photos'], ['gallery', 'Gallery']] as const) {
    const urls = (now[k] as Photo[]).map((p) => p.url ?? '');
    const old = new Set((was[k] as Photo[]).map((p) => p.url));
    if (urls.some((u) => !old.has(u) && !/^https:\/\/[^\s"<>]+$/.test(u))) return `${label}: every photo needs an upload or an address starting with https://`;
  }
  if (now.topPhotos.length !== was.topPhotos.length) return `The page shows exactly ${was.topPhotos.length} top photos: replace one instead of adding or removing.`;
  if (!now.gallery.length) return 'The gallery needs at least one photo.';
  return null;
}
