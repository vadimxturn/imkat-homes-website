// Projects and events made in the CMS ("Create new", CMS11). They were never on the WordPress site, so they have no
// stored page: their file in content/project-pages/ or content/event-pages/ holds everything that is their own, and
// "created" (when it was first published) tells it from the others, which name their stored page in "file". What all
// pages of the kind share (styles, header, popups, the questions' search data) comes from the page named in BASE.
//   { "path": "/project/oak-park-adu/", "created": "2026-12-22T…", "search": { "title", "description" }, …values }
// lib/content.js adds the pages, lib/data/projects.ts and newEventHtml() draw them, withNewCards() and
// lib/data/projectCards.ts put their cards into the lists.
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import { ContentError, pagePath, record, text } from '@/lib/data/validate';
import { isOver } from '@/lib/events';
import { inside, writeEvent, type EventFields } from '@/lib/html/eventFields.mjs';
import type { ProjectFields } from '@/lib/html/projectFields.mjs';
import type { PagePath, PageRecord, SiteId } from '@/types/content';
import type { Photo } from '@/types/cityPageWidgets';
import type { EventsData, ProjectListData } from '@/types/liveBlocks';

type Kind = 'project' | 'event';
interface NewEntry {
  path: PagePath;
  site: SiteId;
  created: string;
  search: { title: string; description: string };
}
export type NewProject = NewEntry & ProjectFields;
export type NewEvent = NewEntry & EventFields;

const RECORDS = { main: mainPages as unknown as Record<string, PageRecord>, reno: renoPages as unknown as Record<string, PageRecord> };
/** The stored page whose shared parts a new page takes */
export const BASE: Record<Kind, Record<SiteId, PagePath>> = {
  project: { main: '/project/393-sqft-adu/', reno: '/reno/project/393-sqft-adu/' },
  event: { main: '/events/746-sqft-adu-open-house/', reno: '/reno/events/748-sqft-citrus-heights-open-house/' },
};
const DIR: Record<Kind, string> = { project: 'content/project-pages', event: 'content/event-pages' };
const ADDRESS: Record<Kind, RegExp> = { project: /^(?:\/reno)?\/project\/[a-z0-9-]+\/$/, event: /^(?:\/reno)?\/events\/[a-z0-9-]+\/$/ };

/** A file made in the CMS rather than read from a stored page */
export const isNew = (entry: object): boolean => 'created' in entry;

const https = (url: unknown) => typeof url === 'string' && /^https:\/\/[^\s"<>]+$/.test(url);

function load<T extends NewEntry>(kind: Kind, check: (e: T, where: string) => void): Map<string, T> {
  const out = new Map<string, T>();
  for (const site of ['main', 'reno'] as const) {
    const dir = path.join(process.cwd(), DIR[kind], site);
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
      const where = `${DIR[kind]}/${site}/${f}`;
      const data = record(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), where);
      if (!isNew(data)) continue;
      const p = pagePath(data.path, `${where}: path`);
      if (!ADDRESS[kind].test(p) || p.startsWith('/reno/') !== (site === 'reno') || !p.endsWith(`/${f.replace(/\.json$/, '')}/`)) throw new ContentError(`${where}: "${p}" is not the address of this file`);
      if (RECORDS[site][p]) throw new ContentError(`${where}: ${p} is already a page of the site`);
      if (Number.isNaN(Date.parse(text(data, 'created', where)))) throw new ContentError(`${where}: "created" must be a date`);
      const search = record(data.search, `${where}: search`);
      text(search, 'title', `${where}: search`);
      // a shorter one is not used as it is (lib/content.js metadataFor)
      if (text(search, 'description', `${where}: search`).length < 50) throw new ContentError(`${where}: search.description needs at least 50 characters`);
      text(data, 'title', where);
      const entry = { ...data, site } as unknown as T;
      check(entry, where);
      out.set(p, entry);
    }
  }
  return out;
}

let projects: Map<string, NewProject> | undefined;
export const newProjects = (): Map<string, NewProject> =>
  (projects ??= load<NewProject>('project', (e, where) => {
    if (e.topPhotos?.length !== 5 || !e.gallery?.length || ![...e.topPhotos, ...e.gallery].every((p) => https(p.url))) throw new ContentError(`${where}: 5 top photos and a gallery, each with an https address, are needed`);
    for (const k of ['location', 'area', 'bedrooms', 'bathrooms', 'details'] as const) text(e as unknown as Record<string, unknown>, k, where);
  }));

let events: Map<string, NewEvent> | undefined;
export const newEvents = (): Map<string, NewEvent> =>
  (events ??= load<NewEvent>('event', (e, where) => {
    if (!https(e.photo?.url)) throw new ContentError(`${where}: a photo with an https address is needed`);
    for (const k of ['date', 'startTime', 'locationName', 'introHtml'] as const) text(e as unknown as Record<string, unknown>, k, where);
    if (Number.isNaN(Date.parse(e.date))) throw new ContentError(`${where}: "${e.date}" is not a date like "December 18, 2026"`);
  }));

/** Newest first */
export const newestProjects = (site: SiteId): NewProject[] =>
  [...newProjects().values()].filter((p) => p.site === site).sort((a, b) => b.created.localeCompare(a.created) || a.path.localeCompare(b.path));

/** Whether a page made in the CMS is drawn in the client's own design, as the other pages of its kind are */
export const isNewClientDesign = (p: string): boolean => newEvents().has(p) || newProjects().get(p)?.site === 'main';

// --- the pages ---
const ID = 'new:';

function pageOf(kind: Kind, e: NewEntry, photo: string): PageRecord {
  const base = RECORDS[e.site][BASE[kind][e.site]];
  if (!base) throw new ContentError(`lib/data/newEntries.ts: BASE names ${BASE[kind][e.site]}, which is not a page of the site`);
  // Reno's project pages are copies of the main site's and hidden from search. One that is only on Reno is not a copy
  const copy = kind === 'project' && e.site === 'reno' && hasMainProject(e.path.replace(/^\/reno/, ''));
  return {
    ...base,
    id: `${ID}${e.path}`,
    title: e.search.title,
    description: e.search.description,
    ogImage: photo,
    robots: kind === 'project' && !copy ? RECORDS.main[BASE.project.main]!.robots : base.robots,
    bodyClass: base.bodyClass.replace(/\bpostid-\d+ /, ''),
  };
}
const hasMainProject = (p: string) => p in RECORDS.main || newProjects().has(p);

/** The page records of all entries made in the CMS */
export function buildNewPages(): Record<string, PageRecord> {
  return Object.fromEntries([
    ...[...newProjects().values()].map((e) => [e.path, pageOf('project', e, e.topPhotos[0]!.url)]),
    ...[...newEvents().values()].map((e) => [e.path, pageOf('event', e, e.photo.url)]),
  ]);
}

export const newPageId = (p: string): string => `${ID}${p}`;

/** The body of a new event's page (`id`: its page record's), or undefined for another page */
export function newEventHtml(id: string): string | undefined {
  const e = id.startsWith(ID) ? newEvents().get(id.slice(ID.length)) : undefined;
  if (!e) return undefined;
  const base = RECORDS[e.site][BASE.event[e.site]]!;
  let html = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', `${base.id}.html`), 'utf8');
  const post = html.match(/elementor-location-single post-(\d+) /)?.[1];
  if (!post) throw new ContentError(`${base.id}.html: no post number, so it cannot be the base of new events`);
  html = writeEvent(html, e)
    .replace(`elementor-location-single post-${post} `, 'elementor-location-single ')
    .replace(/ data-rocket-location-hash="[^"]*"/g, '')
    // the forms name the event they are sent for: by its address, as it has no WordPress number
    .replace(/<input\b[^>]*\bname="(?:queried_id|form_fields\[event_id\])"[^>]*>/g, (tag) => tag.replace(`value="${post}"`, `value="${e.path.split('/').at(-2)}"`));
  // without a map address there is no map
  return e.address ? html : withoutMap(html, base.id);
}

function withoutMap(html: string, id: string): string {
  const start = html.indexOf('<div class="imk-ev__block"><h2 class="imk-ev__h2">Where it is</h2>');
  const map = inside(html, '249c4e3');
  if (start < 0 || !map) throw new ContentError(`${id}.html: no map block, so it cannot be the base of new events`);
  // the block closes after the map's own div and its frame
  const end = /^<\/div>\s*<\/div>\s*<\/div>/.exec(html.slice(map[1]));
  if (!end) throw new ContentError(`${id}.html: the map block does not end as expected`);
  return html.slice(0, start) + html.slice(map[1] + end[0].length);
}

// --- their cards in the lists ---
/** Where new projects stand in a site's list: on the main site after the six featured ones (tools/feature_projects.py) */
export const NEW_PROJECTS_AT: Record<SiteId, number> = { main: 6, reno: 0 };
const cardPhoto = (photo: { url: string; alt: string }, title: string, className: string): Photo => ({ src: photo.url, alt: photo.alt || title, className, loading: 'lazy' });

/** The list with the new projects in their place, and as many cards as before: "Load more" shows the rest */
function projectList(d: ProjectListData, site: SiteId): ProjectListData {
  const added = newestProjects(site);
  if (!added.length) return d;
  const into = <T>(cards: T[], own: T[], at: number) => [...cards.slice(0, at), ...own, ...cards.slice(at)].slice(0, cards.length);
  const cards = added.map((p) => ({
    href: p.path,
    photo: cardPhoto(p.topPhotos[0]!, p.title, 'attachment-full size-full wp-post-image'),
    hover: cardPhoto(p.topPhotos[0]!, p.title, 'hover-image wp-post-image'),
    title: p.title,
    location: p.location,
    facts: [{ kind: 'project-area', text: p.area }, { kind: 'bedroom', text: `${p.bedrooms} Bedroom` }, { kind: 'bathroom', text: `${p.bathrooms} ${p.bathrooms === '1' ? 'Bathroom' : 'Bathrooms'}` }],
    bedrooms: p.bedrooms,
  }));
  const small = added.map((p) => ({
    href: p.path,
    photo: cardPhoto(p.topPhotos[0]!, p.title, 'attachment-medium size-medium wp-post-image'),
    title: p.title,
    location: p.location,
    facts: [p.area, p.bedrooms, p.bathrooms],
    id: '',
    bedrooms: p.bedrooms,
  }));
  return { ...d, cards: into(d.cards, cards, NEW_PROJECTS_AT[site]), small: into(d.small, small, 0) };
}

/** The new events of a site that are still to come, each before the first card with a later date */
export function upcomingNewEvents(site: SiteId): NewEvent[] {
  return [...newEvents().values()].filter((e) => e.site === site && !isOver(e.date)).sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
}
function eventList(d: EventsData, site: SiteId, icons: EventsData['icons']): EventsData {
  const added = upcomingNewEvents(site);
  if (!added.length) return d;
  const events = [...d.events];
  for (const e of added) {
    const later = events.findIndex((x) => Date.parse(x.date) > Date.parse(e.date));
    events.splice(later < 0 ? events.length : later, 0, {
      href: e.path,
      photo: cardPhoto(e.photo, e.title, 'attachment-large size-large wp-post-image'),
      title: e.title,
      location: e.address || e.locationName,
      time: [e.startTime, e.endTime].filter(Boolean).join(' - '),
      date: e.date,
      more: 'View Details',
    });
  }
  // a list that was empty has no drawings of its own
  return { events, icons: d.events.length ? d.icons : icons };
}

const isProjectList = (v: Record<string, unknown>) => 'filters' in v && 'cards' in v && 'small' in v && 'smallIcons' in v;
const isEventList = (v: Record<string, unknown>) => Array.isArray(v.events) && 'icons' in v;
/** A page's sections with the cards of the new projects and events in its lists. `icons`: the event cards' drawings */
export function withNewCards<T>(value: T, site: SiteId, icons: EventsData['icons']): T {
  if (Array.isArray(value)) return value.map((v) => withNewCards(v, site, icons)) as T;
  if (!value || typeof value !== 'object') return value;
  const v = value as Record<string, unknown>;
  if (isProjectList(v)) return projectList(value as unknown as ProjectListData, site) as T;
  if (isEventList(v)) return eventList(value as unknown as EventsData, site, icons) as T;
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, withNewCards(x, site, icons)])) as T;
}
