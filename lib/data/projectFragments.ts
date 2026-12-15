// Blocks every project page of a site shows word for word, still captured: the reviews wall (main site), the common
// questions and the drawing of the call-to-action. Read once from the site's reference project ("sharedFrom" in
// content/templates/project-page.json).
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import { byDataId, byOpening, inner } from '@/lib/html/elements';
import type { PageRecord } from '@/types/content';

const DRAWING = { wide: 'b680439', phone: 'f9b8639' } as const;

export interface ProjectShared {
  /** Main site only; Reno pages carry their own reviews block */
  reviews?: string;
  /** The common questions, each one <details> element */
  questions: string[];
  /** The whole captured questions section, for pages without questions of their own */
  faq: string;
  drawing: { wide: string; phone: string };
}

const cache = new Map<string, ProjectShared>();

export function projectShared(from: string): ProjectShared {
  const done = cache.get(from);
  if (done) return done;
  const page = ({ ...mainPages, ...renoPages } as Record<string, PageRecord>)[from];
  if (!page) throw new Error(`content/templates/project-page.json: sharedFrom ${from} is not a captured page`);
  const html = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', `${page.id}.html`), 'utf8');
  const fail = (what: string) => new Error(`lib/data/projectFragments.ts: no ${what} in ${from}`);
  const faq = byOpening(html, /<section class="imk-faq">/);
  const list = faq && byOpening(faq, /<div class="imk-faq__list">/);
  const wide = byDataId(html, DRAWING.wide);
  const phone = byDataId(html, DRAWING.phone);
  if (!faq || !list || !wide || !phone) throw fail('questions or drawing');
  const questions: string[] = [];
  for (let rest = inner(list); ; ) {
    const at = rest.search(/<details\b/);
    if (at < 0) break;
    const item = byOpening(rest.slice(at), /<details\b[^>]*>/)!;
    questions.push(item);
    rest = rest.slice(at + item.length);
  }
  const shared = {
    reviews: byOpening(html, /<section aria-labelledby="imk-rev-title" class="imk-rev">/),
    questions,
    faq,
    drawing: { wide: inner(wide).trim(), phone: inner(phone).trim() },
  };
  cache.set(from, shared);
  return shared;
}
