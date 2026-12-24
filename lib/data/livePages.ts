// The service, list and landing pages as typed data (types/livePage.ts), for components/templates/LivePageTemplate.tsx:
//   content/live-pages/<family>/<page>.json   a page's sections. A Reno or office page names the main page it is a copy of
//                                             ("like") and holds only what it says otherwise; null: not on this page
//   content/live-pages/icons.json             the drawings, once each ("@icon/<name>" in a page)
import fs from 'node:fs';
import path from 'node:path';
import { ContentError } from '@/lib/data/validate';
import { withNewCards } from '@/lib/data/newEntries';
import { withoutTakenOff } from '@/lib/data/takenOff';
import { getSite, siteOf, withSiteRating } from '@/lib/data/sites';
import type { HeadingData } from '@/types/cityPageWidgets';
import type { EventsData } from '@/types/liveBlocks';
import type { LivePage } from '@/types/livePage';
import { regionOffices, withRegionLinksDeep } from '@/lib/regions.mjs';
import { officeSites } from '@/lib/franchises.mjs';
import { withRegionLists } from '@/lib/data/regionLists';
import { withMainPhone } from '@/lib/text/phone';

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type Entry = Record<string, Json>;

const DIR = path.join(process.cwd(), 'content', 'live-pages');
const read = (...file: string[]) => withMainPhone(JSON.parse(fs.readFileSync(path.join(DIR, ...file), 'utf8'))) as Entry;
const isEntry = (v: Json | undefined): v is Entry => typeof v === 'object' && v !== null && !Array.isArray(v);

/** `base` with the changes of a page that is its copy; "$items": changes to single items of a list */
function merge(base: Json | undefined, own: Json, where: string): Json {
  if (!isEntry(own)) return own;
  if ('$items' in own) {
    if (!Array.isArray(base)) throw new ContentError(`${where}: changes items of a list the main page does not have`);
    const changes = own.$items as Entry;
    return base.map((item, i) => (String(i) in changes ? merge(item, changes[i]!, `${where}[${i}]`) : item));
  }
  const out: Entry = isEntry(base) ? { ...base } : {};
  for (const [k, v] of Object.entries(own)) {
    if (v === null) delete out[k];
    else out[k] = merge(out[k], v, `${where}.${k}`);
  }
  return out;
}

function withIcons(value: Json, icons: Entry, where: string): Json {
  if (typeof value === 'string') {
    if (!value.startsWith('@icon/')) return value;
    const icon = icons[value.slice(6)];
    if (icon === undefined) throw new ContentError(`${where}: no drawing "${value}" in content/live-pages/icons.json`);
    return icon;
  }
  if (Array.isArray(value)) return value.map((v) => withIcons(v, icons, where));
  return isEntry(value) ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withIcons(v, icons, where)])) : value;
}

const plainText = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** What can only be told from the whole page: a title drawn again (the phone hero) is not a second <h1> (lib/seo.js
 *  singleH1), and a figure in a heading of its own is the Google rating when the next words say so */
function pageRules(page: LivePage): void {
  const site = getSite(siteOf(page.path));
  let title: string | undefined;
  let figure: HeadingData | undefined;
  const walk = (value: unknown): void => {
    if (typeof value === 'string') {
      if (figure) figure.html = withSiteRating(site, figure.html, value);
      figure = undefined;
    } else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') {
      const heading = value as HeadingData;
      if (heading.tag === undefined || heading.html === undefined) return Object.values(value).forEach(walk);
      walk(heading.html);
      if (/^\d\.\d$/.test(heading.html)) figure = heading;
      if (heading.tag !== 'h1') return;
      const text = plainText(heading.html);
      if (title === undefined) title = text;
      else if (text === title) heading.copy = true;
    }
  };
  page.order.forEach((name) => walk(page.sections[name]));
}

let pages: Map<string, LivePage> | undefined;
function allPages(): Map<string, LivePage> {
  if (pages) return pages;
  pages = new Map();
  if (!fs.existsSync(DIR)) return pages;
  const icons = read('icons.json');
  // the drawings of an event card, for a list that had no events (Reno)
  const eventIcons = (withIcons(read('events-list', 'events.json'), icons, 'events.json') as unknown as { sections: { allEvents: { events: EventsData } } }).sections.allEvents.events.icons;
  for (const family of fs.readdirSync(DIR).filter((f) => !f.includes('.'))) {
    const byPath = new Map<string, Entry>();
    for (const file of fs.readdirSync(path.join(DIR, family))) {
      const entry = read(family, file);
      byPath.set(entry.path as string, entry);
    }
    const whole = (entry: Entry, where: string): Entry => {
      const { like, ...own } = entry;
      if (like === undefined) return own;
      const base = byPath.get(like as string);
      if (!base) throw new ContentError(`${where}: "like" must name a page of the family, not ${String(like)}`);
      return merge(whole(base, where), own, where) as Entry;
    };
    for (const [address, entry] of byPath) {
      const where = `content/live-pages/${family}, ${address}`;
      const page = withIcons(whole(entry, where), icons, where) as unknown as LivePage;
      const missing = page.order?.filter((s) => !page.sections?.[s]);
      if (!page.path || !page.root || !page.order?.length || missing.length) throw new ContentError(`${where}: path, root and the content of every section in "order" are needed ${missing?.join(', ')}`);
      pageRules(page);
      const site = siteOf(page.path) === 'reno' ? 'reno' : 'main';
      pages.set(page.path, { ...page, sections: withNewCards(withoutTakenOff(page.sections, site), site, eventIcons), family });
    }
  }
  // an office with city pages but no list page of its own yet (Stockton): the Walnut Creek list, in its words
  const pattern = pages.get('/walnut-creek/cities/');
  for (const office of regionOffices) {
    if (!pattern || office === 'reno' || pages.has(`/${office}/cities/`)) continue;
    const site = officeSites.find((s: { site: string }) => s.site === office) as { site: string; name: string; county: string } | undefined;
    if (!site) continue;
    const { name } = site;
    const county = `${site.county} County`;
    const words = (text: string) => text.replaceAll('Contra Costa and the East Bay', county).replaceAll('the East Bay', county).replaceAll('East Bay', county).replaceAll('Walnut Creek', name);
    const reword = (v: unknown): unknown => (typeof v === 'string' ? words(v) : Array.isArray(v) ? v.map(reword) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, reword(x)])) : v);
    pages.set(`/${office}/cities/`, { ...pattern, path: `/${office}/cities/`, sections: reword(pattern.sections) as LivePage['sections'] });
  }
  // links to a city page lead to its office site's address; the city lists show the cities of their office (lib/regions.mjs)
  for (const [address, page] of pages) pages.set(address, withRegionLists({ ...page, sections: withRegionLinksDeep(page.sections) as LivePage['sections'] }));
  return pages;
}

export const getLivePage = (path: string): LivePage | undefined => allPages().get(path);
