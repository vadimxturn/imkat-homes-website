// Event pages: content/event-pages/<main|reno>/<slug>.json, one file per event (scripts/extract-event-pages.mjs writes
// them from the copies of the live pages, lib/data/eventEdits.ts puts them into the site).
import { listItemFromEdit } from './cmsLists';

export const EVENTS_DIR = 'content/event-pages';
export const EVENT_SITES = ['main', 'reno'] as const;
export const eventFile = (site: string, slug: string) => `${EVENTS_DIR}/${site}/${slug}.json`;

type Obj = Record<string, any>;
const TEXTS = ['title', 'date', 'startTime', 'endTime', 'locationName', 'address', 'introHtml'];

export function eventFromFile(site: 'main' | 'reno', file: string, source: string) {
  const e = JSON.parse(source) as Obj;
  const slug = file.split('/').pop()!.replace(/\.json$/, '');
  return {
    key: `${site}:${slug}`, site, slug, wpPath: e.path as string,
    ...(Object.fromEntries(TEXTS.map((k) => [k, e[k] ?? ''])) as Record<string, string>),
    title: e.title as string,
    heroImageUrl: e.photo?.url ?? '', heroImageAlt: e.photo?.alt ?? '',
  };
}

export function eventFileFromEdit(source: string, edit: Obj): { text: string; changed: boolean } {
  const orig = JSON.parse(source) as Obj;
  const next = listItemFromEdit(orig, edit, TEXTS);
  next.photo = { url: edit.heroImageUrl || orig.photo.url, alt: edit.heroImageAlt ?? orig.photo.alt };
  if (JSON.stringify(next) === JSON.stringify(orig)) return { text: source, changed: false };
  return { text: JSON.stringify(next, null, 2) + '\n', changed: true };
}

const NAMES: Record<string, string> = { title: 'Title', date: 'Date', startTime: 'Start time', endTime: 'End time', locationName: 'Place', address: 'Map address', introHtml: 'Text' };
/** Why these values cannot be published, or null */
export function eventProblem(source: string, text: string): string | null {
  const was = JSON.parse(source) as Obj;
  const now = JSON.parse(text) as Obj;
  for (const k of TEXTS) {
    if (was[k] && !String(now[k] ?? '').trim()) return `${NAMES[k]} cannot be empty.`;
    if (!was[k] && now[k]) return `This page has no place for "${NAMES[k]}": leave it empty.`;
  }
  // the site hides past events by this date, so it has to be one a browser reads
  if (now.date !== was.date && (!/^[A-Z][a-z]+ \d{1,2}, \d{4}$/.test(now.date) || Number.isNaN(Date.parse(now.date)))) return 'Write the date like "December 18, 2026".';
  return null;
}
