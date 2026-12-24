// The single event pages as they are on https://imkatconstruction.com (Elementor layout 1175), as typed data
// (types/event.ts) for components/templates/EventTemplate.tsx:
//   content/event-pages/<site>/<slug>.json   the event: title, date, times, place, map, text, photo (edited in the CMS)
//   content/event-layout/pages.json          the rest of its page: post id, photo sizes, second text, host, form titles
//   content/event-layout/shared.json         what all events show: form, benefits, packages, projects; "reno"
//                                            holds only what differs from "main" (questions: content/faq/)
// scripts/extract-event-pages.mjs writes the first two from the pages copied from live. An event that is not in
// pages.json yet is drawn from its copy (lib/content.js).
import fs from 'node:fs';
import path from 'node:path';
import pagesFile from '@/content/event-layout/pages.json';
import sharedFile from '@/content/event-layout/shared.json';
import { withoutTakenOff } from '@/lib/data/takenOff';
import { ContentError, num, pagePath, record, text } from '@/lib/data/validate';
import type { EventFields } from '@/lib/html/eventFields.mjs';
import type { Photo } from '@/types/cityPageWidgets';
import type { SiteId } from '@/types/content';
import type { EventHost, EventPage, EventShared } from '@/types/event';
import type { Form } from '@/types/form';
import { withMainPhone } from '@/lib/text/phone';

const DIR = path.join(process.cwd(), 'content', 'event-pages');
const LAYOUT = 'content/event-layout/pages.json';
const SECTIONS: (keyof EventShared)[] = ['details', 'benefits', 'packages', 'projects'];
const html = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function sharedOf(site: SiteId): EventShared {
  const { main, reno } = sharedFile as unknown as { main: EventShared; reno: Partial<EventShared> };
  const out = Object.fromEntries(SECTIONS.map((s) => [s, { ...main[s], ...(site === 'reno' ? reno[s] : undefined) }]));
  for (const s of SECTIONS)
    for (const k of Object.keys(reno[s] ?? {})) if (!(k in main[s])) throw new ContentError(`content/event-layout/shared.json: reno.${s}.${k} is not a field of the layout`);
  return withoutTakenOff(out as unknown as EventShared, site);
}

/** The photo with its sizes and smaller copies, unless the CMS put another photo there */
export function photoOf(photo: EventFields['photo'], copied: Photo): Photo {
  if (photo.url === copied.src) return { ...copied, alt: photo.alt };
  const { className, fetchpriority, decoding } = copied;
  return { src: photo.url, alt: photo.alt, ...(className && { className }), ...(fetchpriority && { fetchpriority }), ...(decoding && { decoding }) };
}

function load(): Map<string, EventPage> {
  const { hosts, pages } = pagesFile as unknown as { hosts: Record<string, EventHost>; pages: Record<string, Record<string, unknown>> };
  const shared = { main: sharedOf('main'), reno: sharedOf('reno') };
  const out = new Map<string, EventPage>();
  for (const site of ['main', 'reno'] as const) {
    for (const f of fs.readdirSync(path.join(DIR, site)).filter((x) => x.endsWith('.json')).sort()) {
      const where = `content/event-pages/${site}/${f}`;
      const e = record(withMainPhone(JSON.parse(fs.readFileSync(path.join(DIR, site, f), 'utf8'))), where) as unknown as EventFields & Record<string, unknown>;
      const p = pagePath(e.path, `${where}: path`);
      const page = pages[p];
      if (!page) continue;
      const at = `${LAYOUT}: ${p}`;
      const title = text(e, 'title', where);
      for (const k of ['date', 'startTime', 'endTime', 'locationName', 'address', 'introHtml'] as const)
        if (typeof e[k] !== 'string') throw new ContentError(`${where}: "${k}" must be a text`);
      if (!e.photo?.url) throw new ContentError(`${where}: photo.url is needed`);
      const copied = record(page.photo, `${at}.photo`) as unknown as Photo;
      if (!copied.src) throw new ContentError(`${at}: photo.src is needed`);
      const host = page.host === undefined ? undefined : hosts[String(page.host)];
      if (page.host !== undefined && !host) throw new ContentError(`${at}: no host "${String(page.host)}"`);
      if (page.introIn !== undefined && page.introIn !== 'learn') throw new ContentError(`${at}: introIn can only be "learn"`);
      // "{title}" stands for the event's title, so a title changed in the CMS is also the one the form sends
      const sent = (key: string) => (page[key] === undefined ? title : String(page[key]).replace('{title}', title));
      const learn = page.learnHtml as string | undefined;
      out.set(p, {
        path: p,
        site,
        postId: num(page, 'postId', at),
        title: html(title),
        date: html(e.date),
        startTime: html(e.startTime),
        endTime: html(e.endTime),
        place: html(e.locationName),
        mapAddress: e.address,
        photo: photoOf(e.photo, copied),
        ...(page.introIn === 'learn' ? { learnHtml: e.introHtml } : { introHtml: e.introHtml, ...(learn !== undefined && { learnHtml: learn }) }),
        ...(host && { host }),
        sends: { pageTitle: sent('pageTitle'), title: sent('formTitle') },
        shared: shared[site],
      });
    }
  }
  for (const p of Object.keys(pages)) if (!out.has(p)) throw new ContentError(`${LAYOUT}: ${p} has no file in content/event-pages/`);
  return out;
}

let events: Map<string, EventPage> | undefined;
/** The event page at this address, if its data is here */
export const getEventPage = (p: string): EventPage | undefined => (events ??= load()).get(p);

/** The reservation form of one of the page's two cards (its widget id), with what it sends about the event */
export function eventForm({ postId, sends, shared }: EventPage, id: string): Form {
  const value: Record<string, string> = { posttitle: sends.title, event_id: String(postId) };
  const { form } = shared.details;
  return {
    ...form,
    sends: [
      { name: 'post_id', value: '1175' },
      { name: 'form_id', value: id },
      { name: 'referer_title', value: sends.pageTitle },
      { name: 'queried_id', value: String(postId) },
    ],
    fields: form.fields.map((f) => (f.type === 'hidden' && f.key in value ? { ...f, value: value[f.key] } : f)),
  };
}
