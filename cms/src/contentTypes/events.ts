// Event pages: content/event-pages/<main|reno>/<slug>.json, one file per event (scripts/extract-event-pages.mjs writes
// them from the copies of the live pages, lib/data/eventEdits.ts puts them into the site).
import { listItemFromEdit } from './cmsLists';
import { isPhotoUrl, paragraphs, pathOf, searchFromFile, searchProblem, searchToFile, setOff, shorten, tagsProblem, textsProblem } from './newEntry';
import { plain } from './sitePages';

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
    ...searchFromFile(e),
    hidden: Boolean(e.hidden),
  };
}

export function eventFileFromEdit(source: string, edit: Obj): { text: string; changed: boolean } {
  const orig = JSON.parse(source) as Obj;
  const next = listItemFromEdit(orig, edit, TEXTS);
  next.photo = { url: edit.heroImageUrl || orig.photo.url, alt: edit.heroImageAlt ?? orig.photo.alt };
  if (orig.created) {
    if (next.introHtml !== orig.introHtml) next.introHtml = paragraphs(String(next.introHtml ?? ''));
    next.search = searchOf(next, edit); // the others have theirs under SEO Pages
  }
  setOff(next, edit.hidden);
  if (JSON.stringify(next) === JSON.stringify(orig)) return { text: source, changed: false };
  return { text: JSON.stringify(next, null, 2) + '\n', changed: true };
}

const NAMES: Record<string, string> = { title: 'Title', date: 'Date', startTime: 'Start time', endTime: 'End time', locationName: 'Place', address: 'Map address', introHtml: 'Text' };
/** Why these values cannot be published, or null */
export function eventProblem(source: string, text: string): string | null {
  const was = JSON.parse(source) as Obj;
  const now = JSON.parse(text) as Obj;
  if (now.created) return newEventProblem(now);
  for (const k of TEXTS) {
    if (was[k] && !String(now[k] ?? '').trim()) return `${NAMES[k]} cannot be empty.`;
    if (!was[k] && now[k]) return `This page has no place for "${NAMES[k]}": leave it empty.`;
  }
  // the site hides past events by this date, so it has to be one a browser reads
  if (now.date !== was.date && (!/^[A-Z][a-z]+ \d{1,2}, \d{4}$/.test(now.date) || Number.isNaN(Date.parse(now.date)))) return 'Write the date like "December 18, 2026".';
  return null;
}

// ---- an event made in the CMS: the website draws it from this file alone (lib/data/newEntries.ts)

/** The search fields; an empty one is made from the event's own texts */
function searchOf(e: Obj, edit: Obj) {
  const search = searchToFile(edit);
  return {
    title: search.title || (e.title ? `${e.title}${e.path.startsWith('/reno/') ? ' | Reno ADU Builder' : ''} | Imkat Homes` : ''),
    description: search.description || shorten(`${e.title}, ${e.date}, ${e.locationName}. ${plain(e.introHtml ?? '')}`),
  };
}

export function newEventFile(site: string, slug: string, edit: Obj, created: string): string {
  const values = Object.fromEntries(TEXTS.map((k) => [k, String(edit[k] ?? '').trim()])) as Record<string, string>;
  values.introHtml = paragraphs(values.introHtml!);
  const path = pathOf('event', site, slug);
  const file = {
    path, created, search: searchOf({ path, ...values }, edit),
    ...values, photo: { url: String(edit.heroImageUrl ?? '').trim(), alt: String(edit.heroImageAlt ?? '').trim() },
  };
  return JSON.stringify(file, null, 2) + '\n';
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** The last moment of a day written like "December 18, 2026" (Pacific time), or null when there is no such day */
export function dayEnd(date: string): Date | null {
  const [, month, day, year] = date.match(/^([A-Z][a-z]+) (\d{1,2}), (\d{4})$/) ?? [];
  const m = MONTHS.indexOf(month ?? '');
  if (m < 0 || Number(day) < 1 || Number(day) > new Date(Date.UTC(Number(year), m + 1, 0)).getUTCDate()) return null;
  return new Date(Date.UTC(Number(year), m, Number(day) + 1, 8) - 1000);
}

/** What the page and the cards need; the website's build stops on a file without it */
export function newEventProblem(e: Obj): string | null {
  for (const k of ['title', 'date', 'startTime', 'locationName', 'introHtml']) if (!e[k]) return `${NAMES[k]} cannot be empty.`;
  if (!dayEnd(e.date)) return 'Write the date like "December 18, 2026".';
  for (const k of ['startTime', 'endTime']) if (e[k] && !/^(1[0-2]|[1-9]):[0-5]\d (am|pm)$/.test(e[k])) return `${NAMES[k]}: write it like "11:00 am".`;
  const texts = textsProblem([...['title', 'locationName', 'address'].map((k): [string, string, 'text'] => [NAMES[k]!, e[k], 'text']), ['Text', e.introHtml, 'rich']], e.path);
  if (texts) return texts;
  const tags = tagsProblem(e.introHtml);
  if (tags) return `Text ${tags}.`;
  if (!isPhotoUrl(e.photo?.url)) return 'Add a photo: an upload or an address starting with https://';
  return searchProblem(e.search, e.path);
}
