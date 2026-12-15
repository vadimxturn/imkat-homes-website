// Blocks every event page of a site shows word for word under the event, still captured: the ADU benefits, reviews,
// interior packages, recent projects and common questions. Read once from the site's reference event ("sharedFrom" in
// content/templates/event-page.json), as a list of whole elements in page order.
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import { byOpening, elementAt, inner } from '@/lib/html/elements';
import type { PageRecord } from '@/types/content';

const cache = new Map<string, string[]>();

export function eventShared(from: string): string[] {
  const done = cache.get(from);
  if (done) return done;
  const page = ({ ...mainPages, ...renoPages } as Record<string, PageRecord>)[from];
  if (!page) throw new Error(`content/templates/event-page.json: sharedFrom ${from} is not a captured page`);
  const html = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', `${page.id}.html`), 'utf8');
  const root = html.match(/^\s*<div\b[^>]*>/) && elementAt(html, html.indexOf('<div'));
  const event = root && byOpening(root, /<section class="imk-ev">/);
  if (!root || !event) throw new Error(`lib/data/eventFragments.ts: no event section in ${from}`);
  const blocks: string[] = [];
  for (let rest = inner(root).slice(inner(root).indexOf(event) + event.length); ; ) {
    const at = rest.search(/<[a-z]/i);
    if (at < 0) break;
    const block = elementAt(rest, at);
    if (!block) throw new Error(`lib/data/eventFragments.ts: an unclosed block under the event in ${from}`);
    blocks.push(block);
    rest = rest.slice(at + block.length);
  }
  if (!blocks.length) throw new Error(`lib/data/eventFragments.ts: no shared blocks under the event in ${from}`);
  cache.set(from, blocks);
  return blocks;
}
