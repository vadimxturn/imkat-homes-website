// The event values edited in the CMS (content/event-pages/<site>/<slug>.json), put into the event cards of the list
// pages and into the copies of the live event pages (the event pages themselves are drawn from them: eventPages.ts).
// A page whose values are those of its copy is not changed at all.
import fs from 'node:fs';
import path from 'node:path';
import { isNew } from '@/lib/data/newEntries';
import { eventChanges, readEvent, writeEvent, writeEventCards, type EventFields } from '@/lib/html/eventFields.mjs';
import { withMainPhone } from '@/lib/text/phone';

interface EventFile extends EventFields {
  path: string;
  /** The copy of the live page the values belong to */
  file: string;
}
const DIR = path.join(process.cwd(), 'content', 'event-pages');

function load(): EventFile[] {
  return ['main', 'reno'].flatMap((site) =>
    fs.readdirSync(path.join(DIR, site)).filter((f) => f.endsWith('.json')).flatMap((f) => {
      const where = `content/event-pages/${site}/${f}`;
      const e = withMainPhone(JSON.parse(fs.readFileSync(path.join(DIR, site, f), 'utf8'))) as EventFile;
      if (isNew(e)) return []; // made in the CMS: no copy of live (lib/data/newEntries.ts)
      if (!e.path || !e.file || !e.title || !e.photo?.url) throw new Error(`${where}: path, file, title and photo are needed`);
      if (e.date && isNaN(Date.parse(e.date))) throw new Error(`${where}: "${e.date}" is not a date like "December 18, 2026"`);
      return e;
    }),
  );
}
let files: Map<string, EventFile> | undefined;
let paths: Map<string, EventFile> | undefined;
const byFile = () => (files ??= new Map(load().map((e) => [e.file, e])));
const byPath = () => (paths ??= new Map([...byFile().values()].map((e) => [e.path, e])));

/** A stored page (its file under content/) with its event values */
export function withEventEdits(file: string, html: string): string {
  const e = byFile().get(`content/${file}`);
  return e ? writeEvent(html, e) : html;
}

/** The event cards of a list page with the same values as the event pages */
export function withCardEdits(html: string): string {
  if (!html.includes('class="event-card"')) return html;
  return writeEventCards(html, (p) => {
    const now = byPath().get(p);
    const was = now && readEvent(withMainPhone(fs.readFileSync(path.join(process.cwd(), now.file), 'utf8')));
    return was && eventChanges(was, now).length ? { was, now } : null;
  });
}
