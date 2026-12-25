// Project pages: content/project-pages/<main|reno>/<slug>.json, one file per project (scripts/extract-copies.mjs
// writes them from pages copied from live, lib/data/projects.ts draws them).
import { same } from '../cityPages/convert';
import { listItemFromEdit } from './cmsLists';
import { isPhotoUrl, pathOf, searchFromFile, searchProblem, searchToFile, setOff, shorten, textsProblem } from './newEntry';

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
    ...searchFromFile(e),
    hidden: Boolean(e.hidden),
  };
}

const photosOf = (list: unknown) => ((list ?? []) as Photo[]).map((p) => ({ url: p.url?.trim() ?? '', alt: p.alt?.trim() ?? '' }));

export function projectFileFromEdit(source: string, edit: Obj): { text: string; changed: boolean } {
  const orig = JSON.parse(source) as Obj;
  const next = listItemFromEdit(orig, Object.fromEntries(Object.entries(TEXTS).map(([k, [field]]) => [k, typeof edit[field] === 'string' ? edit[field].trim() : edit[field]])), Object.keys(TEXTS));
  for (const [k, field] of Object.entries(PHOTOS)) {
    const list = photosOf(edit[field]);
    if (!same(list, orig[k])) next[k] = list;
  }
  if (orig.created) next.search = searchOf(next, edit); // the others have theirs under SEO Pages
  setOff(next, edit.hidden);
  if (JSON.stringify(next) === JSON.stringify(orig)) return { text: source, changed: false };
  return { text: JSON.stringify(next, null, 2) + '\n', changed: true };
}

/** Why these values cannot be published, or null */
export function projectProblem(source: string, text: string): string | null {
  const was = JSON.parse(source) as Obj;
  const now = JSON.parse(text) as Obj;
  if (now.created) return newProjectProblem(now);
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

// ---- a project made in the CMS: the website draws it from this file alone (lib/data/newEntries.ts)

/** The search fields; an empty one is made from the project's own texts */
function searchOf(e: Obj, edit: Obj) {
  const search = searchToFile(edit);
  const city = String(e.location ?? '').replace(/,?\s*(CA|NV|California|Nevada)\b.*$/i, '');
  return { title: search.title || (e.title ? `${e.title}${city ? ` in ${city}` : ''} | IMKAT Homes` : ''), description: search.description || shorten(String(e.details ?? '')) };
}

export function newProjectFile(site: string, slug: string, edit: Obj, created: string): string {
  const values = Object.fromEntries(Object.entries(TEXTS).map(([k, [field]]) => [k, String(edit[field] ?? '').trim()]));
  const file = {
    path: pathOf('project', site, slug), created, search: searchOf(values, edit),
    ...values, topPhotos: photosOf(edit.featuredPhotos), gallery: photosOf(edit.gallery),
  };
  return JSON.stringify(file, null, 2) + '\n';
}

/** What the page and the cards need; the website's build stops on a file without it */
export function newProjectProblem(e: Obj): string | null {
  for (const k of ['title', 'location', 'area', 'bedrooms', 'bathrooms', 'details']) if (!e[k]) return `${TEXTS[k]![1]} cannot be empty.`;
  if (!/^[1-9]\d{2,3}$/.test(e.area)) return 'Area: write only the number of square feet, such as 750.';
  if (!/^[1-9]$/.test(e.bedrooms)) return 'Bedrooms: write a number from 1 to 9 (a studio counts as 1).';
  if (!/^[1-9](\.5)?$/.test(e.bathrooms)) return 'Bathrooms: write a number, such as 1, 1.5 or 2.';
  if (e.yearBuilt && !/^20\d\d$/.test(e.yearBuilt)) return 'Year built: write the year, such as 2026.';
  const texts = textsProblem(Object.keys(TEXTS).filter((k) => !/Url|Cover/.test(k)).map((k) => [TEXTS[k]![1], e[k], 'text']), e.path);
  if (texts) return texts;
  if (e.videoUrl && !/^https:\/\/(www\.|m\.)?(youtube\.com\/(watch\?v=|shorts\/|embed\/)|youtu\.be\/)[\w-]{11}/.test(e.videoUrl)) return 'Video must be a YouTube address, such as https://www.youtube.com/watch?v=…';
  if (e.videoCover && !e.videoUrl) return 'Video cover photo: add the video too, or leave it empty.';
  for (const k of ['tourUrl', 'videoCover']) if (e[k] && !/^https:\/\/[^\s"<>()]+$/.test(e[k])) return `${TEXTS[k]![1]} must be a web address starting with https://`;
  if (e.topPhotos.length !== 5) return `A project page shows exactly 5 top photos, this one has ${e.topPhotos.length}.`;
  if (!e.gallery.length) return 'The gallery needs at least one photo.';
  for (const [k, label] of [['topPhotos', 'Top photos'], ['gallery', 'Gallery']] as const) {
    const n = (e[k] as Photo[]).findIndex((p) => !isPhotoUrl(p.url));
    if (n >= 0) return `${label}: photo ${n + 1} needs an upload or an address starting with https://`;
  }
  return searchProblem(e.search, e.path);
}
