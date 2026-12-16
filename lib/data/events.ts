// Every single event page of the main site (/events/…/) and of /reno/events/…/ in one shape (types/event.ts), read from
// the captured WordPress pages. A page whose HTML is not the shared event layout stays a captured page.
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import { attr, byDataId, byOpening, decode, inner, plain } from '@/lib/html/elements';
import { pagePath } from '@/lib/data/validate';
import { fixCopy } from '@/lib/seo';
import { renoCopy } from '@/lib/renoCopy';
import type { PageRecord, PagePath, SiteId } from '@/types/content';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { hostHtml } from '@/lib/render/eventParts';
import type { Event, EventHost } from '@/types/event';

// Elementor ids of the event layout (WordPress template 1175): each fact is shown twice, at the top and in the card
export const FACT = { date: 'fb2ed63', start: '50cb236', end: '78f88ec', place: 'b537550' } as const;
export const CARD = { date: '903bd76', start: '61d7e85', end: '697414f', place: '0933c43' } as const;
const INTRO = '62789c8';
const LAYOUT = 'elementor-1175';
const IS_EVENT = /^(\/reno)?\/events\/[a-z0-9-]+\/$/;
/** The map of an address, as WordPress embedded it */
export const mapSrc = (address: string): string => `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=m&z=11&output=embed&iwloc=near`;

const read = (id: string) => fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', `${id}.html`), 'utf8');
const textOf = (html: string | undefined) => (html === undefined ? undefined : plain(inner(html)) || undefined);
const hidden = (form: string, name: string) => {
  const tag = form.match(new RegExp(`<input\\b[^>]*\\bname="${name.replace(/[[\]]/g, '\\$&')}"[^>]*>`))?.[0];
  const value = tag && attr(tag, 'value');
  return value === undefined ? undefined : decode(value); // sent as captured, spaces and all
};

function fromCaptured(p: PagePath, page: PageRecord, site: SiteId): (Event & { sourceId: string }) | undefined {
  // the copy fixes every captured page gets (lib/content.js, lib/render/polish.ts), before the text is taken out
  const raw = read(page.id);
  const html = fixCopy(site === 'reno' ? renoCopy(raw) : raw);
  const rootClass = attr(html.match(/^\s*<div\b[^>]*>/)?.[0] ?? '', 'class');
  const section = byOpening(html, /<section class="imk-ev">/);
  if (!rootClass?.includes(LAYOUT) || !section) return undefined;
  const where = `content/wp/html/${page.id}.html`;
  const fail = (what: string): never => {
    throw new Error(`lib/data/events.ts: ${where} has the event layout but ${what}`);
  };
  const img = section.match(/<img\b[^>]*class="imk-ev__img"[^>]*>/)?.[0];
  const title = section.match(/<h1 class="imk-ev__title">([\s\S]*?)<\/h1>/)?.[1];
  const intro = byDataId(section, INTRO);
  const form = byOpening(section, /<form\b[^>]*>/);
  if (!img || !title || intro === undefined || !form) return fail('no photo, title, about text or form');
  const facts = Object.fromEntries(
    (Object.keys(FACT) as (keyof typeof FACT)[]).map((k) => {
      const value = textOf(byDataId(section, FACT[k]));
      if (!value) fail(`no ${k}`);
      if (textOf(byDataId(section, CARD[k])) !== value) fail(`the card's ${k} differs from the one at the top`);
      return [k, value!];
    }),
  ) as Record<keyof typeof FACT, string>;
  if (isNaN(Date.parse(`${facts.date} 12:00 GMT-0800`))) fail(`the date "${facts.date}" is not a date`);
  const iframe = section.match(/<iframe\b[^>]*>/)?.[0];
  const label = iframe && attr(iframe, 'aria-label');
  const mapAddress = label ? plain(label) : undefined;
  if (iframe && (!mapAddress || attr(iframe, 'title') !== label || attr(iframe, 'src')?.replace(/&amp;/g, '&') !== mapSrc(mapAddress))) {
    fail('a map that is not the usual one for its address');
  }
  const learn = byOpening(section, /<ul class="imk-ev__learn">/);
  const sends = {
    refererTitle: hidden(form, 'referer_title'),
    queriedId: hidden(form, 'queried_id'),
    postTitle: hidden(form, 'form_fields[posttitle]'),
    eventId: hidden(form, 'form_fields[event_id]'),
  };
  if (Object.values(sends).some((v) => !v)) fail('a form without its event fields');
  return {
    sourceId: page.id,
    path: p,
    site,
    rootClass,
    title: plain(title),
    photo: { src: attr(img, 'src')!, alt: plain(attr(img, 'alt') ?? '') },
    ...facts,
    introHtml: inner(intro),
    learn: learn ? [...learn.matchAll(/<span>([\s\S]*?)<\/span>/g)].map((m) => plain(m[1]!)) : [],
    host: readHost(byOpening(section, /<div class="imk-ev__host">/), where),
    mapAddress,
    form: sends as Event['form'],
  };
}

// "Meet your host", read from its block and drawn again to check nothing was missed
function readHost(block: string | undefined, where: string): EventHost | undefined {
  if (!block) return undefined;
  const img = block.match(/<img\b[^>]*>/)?.[0] ?? '';
  const text = (re: RegExp) => plain(block.match(re)?.[1] ?? '');
  const host: EventHost = {
    name: text(/<strong>([\s\S]*?)<\/strong>/),
    role: text(/<span>([\s\S]*?)<\/span>/),
    bio: text(/<p>([\s\S]*?)<\/p>/),
    photo: { src: decode(attr(img, 'src') ?? ''), alt: plain(attr(img, 'alt') ?? '') },
  };
  sameMarkup(hostHtml(host), block, `${where} host`);
  return host;
}

let cache: Map<PagePath, Event & { sourceId: string }> | undefined;
function events() {
  if (cache) return cache;
  cache = new Map();
  const captured: [Record<string, PageRecord>, SiteId][] = [
    [mainPages as Record<string, PageRecord>, 'main'],
    [renoPages as Record<string, PageRecord>, 'reno'],
  ];
  for (const [pages, site] of captured) {
    for (const [p, page] of Object.entries(pages)) {
      if (!IS_EVENT.test(p)) continue;
      const event = fromCaptured(pagePath(p, `content/wp/pages ${p}`), page, site);
      if (event) cache.set(event.path, event);
    }
  }
  return cache;
}

/** The event drawn at this address, if `recordId` is the page record it was read from */
export function getEvent(path: string, recordId?: string): Event | undefined {
  const event = events().get(path as PagePath);
  return event && (recordId === undefined || event.sourceId === recordId) ? event : undefined;
}

export const allEvents = (): Event[] => [...events().values()];
