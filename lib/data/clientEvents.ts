// The event pages in the client's own design (content/client-design.json) as typed data, for
// components/templates/ClientEventTemplate.tsx:
//   content/event-pages/<site>/<slug>.json   the event: title, date, times, place, map, text, photo (edited in the CMS)
//   content/event-layout/client.json         "pages": what else is the event's own (form titles, list, host);
//                                            the rest: what all of them show
//   content/event-layout/shared.json         the benefits and project blocks, shared with the live layout
// An event made in the CMS (lib/data/newEntries.ts) is in its own file only. scripts/extract-event-pages.mjs writes "pages".
import fs from 'node:fs';
import path from 'node:path';
import clientFile from '@/content/event-layout/client.json';
import pagesFile from '@/content/event-layout/pages.json';
import { photoOf, sharedOf } from '@/lib/data/eventPages';
import { newEvents } from '@/lib/data/newEntries';
import { withoutTakenOff } from '@/lib/data/takenOff';
import { ContentError, num, pagePath, record, text } from '@/lib/data/validate';
import type { EventFields } from '@/lib/html/eventFields.mjs';
import type { Photo, ProjectGridData } from '@/types/cityPageWidgets';
import type { PagePath, SiteId } from '@/types/content';
import type { ClientEventPage, EventHost } from '@/types/event';
import { withMainPhone } from '@/lib/text/phone';

const DIR = path.join(process.cwd(), 'content', 'event-pages');
const LAYOUT = 'content/event-layout/client.json';
const html = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const SHARED = { main: sharedOf('main'), reno: sharedOf('reno') };

function sharedFor(site: SiteId, sameProjects: boolean): ClientEventPage['shared'] {
  const { benefits, projects } = SHARED[site];
  // the main site's pages show the client's three projects; the small list for phones is the shared one
  const cards = withoutTakenOff(clientFile.projectCards as unknown as ProjectGridData['cards'], 'main');
  return { benefits, projects: site === 'reno' || sameProjects ? projects : { ...projects, projects: { ...projects.projects, cards } } };
}

function eventOf(e: EventFields, p: PagePath, site: SiteId, page: Record<string, unknown>, where: string): ClientEventPage {
  const title = text(e as unknown as Record<string, unknown>, 'title', where);
  for (const k of ['date', 'startTime', 'endTime', 'locationName', 'address', 'introHtml'] as const) if (typeof e[k] !== 'string') throw new ContentError(`${where}: "${k}" must be a text`);
  if (!e.photo?.url) throw new ContentError(`${where}: photo.url is needed`);
  const at = `${LAYOUT}: ${p}`;
  const host = page.host === undefined ? undefined : (pagesFile.hosts as unknown as Record<string, EventHost>)[String(page.host)];
  if (page.host !== undefined && !host) throw new ContentError(`${at}: no host "${String(page.host)}" in content/event-layout/pages.json`);
  // "{title}" stands for the event's title, so a title changed in the CMS is also the one the form sends
  const sent = (key: string) => (page[key] === undefined ? title : String(page[key]).replace('{title}', title));
  const postId = page.postId === undefined ? undefined : num(page, 'postId', at);
  return {
    path: p,
    site,
    ...(postId !== undefined && { postId }),
    formId: postId === undefined ? p.split('/').at(-2)! : String(postId),
    title: html(title),
    date: html(e.date),
    startTime: html(e.startTime),
    endTime: html(e.endTime),
    place: html(e.locationName),
    mapAddress: e.address,
    photo: photoOf(e.photo, page.photo as Photo),
    introHtml: e.introHtml,
    ...(Array.isArray(page.learn) && { learn: page.learn as string[] }),
    ...(host && { host }),
    sends: { pageTitle: sent('pageTitle'), title: sent('formTitle') },
    shared: sharedFor(site, !!page.sharedProjects),
  };
}

function load(): Map<string, ClientEventPage> {
  const pages = clientFile.pages as unknown as Record<string, Record<string, unknown>>;
  const out = new Map<string, ClientEventPage>();
  for (const [p, page] of Object.entries(pages)) {
    const site: SiteId = p.startsWith('/reno/') ? 'reno' : 'main';
    const where = `content/event-pages/${site}/${p.split('/').at(-2)}.json`;
    const e = record(withMainPhone(JSON.parse(fs.readFileSync(path.join(DIR, site, `${p.split('/').at(-2)}.json`), 'utf8'))), where);
    if (e.path !== p) throw new ContentError(`${where}: "path" is not ${p}`);
    out.set(p, eventOf(e as unknown as EventFields, pagePath(p, where), site, page, where));
  }
  for (const [p, e] of newEvents()) {
    const suffix = e.site === 'reno' ? 'Reno ADU Builder | Imkat Homes' : 'ADU Builder in Sacramento | Imkat Homes';
    const photo: Photo = { src: e.photo.url, alt: '', className: 'imk-ev__img', fetchpriority: 'high' };
    out.set(p, eventOf({ ...e, endTime: e.endTime ?? '', address: e.address ?? '' }, e.path, e.site, { pageTitle: `{title} ${e.site === 'reno' ? '|' : '-'} ${suffix}`, photo }, `the event ${p}`));
  }
  return out;
}

let events: Map<string, ClientEventPage> | undefined;
/** The event page at this address, if it is in the client's design */
export const getClientEvent = (p: string): ClientEventPage | undefined => (events ??= load()).get(p);
