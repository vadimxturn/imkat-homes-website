// Blocks every post of a site shows word for word, still captured: the reviews wall, the common questions and the
// drawing of the call-to-action. They are read once from the site's reference post ("sharedFrom" in
// content/templates/post-page.json).
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import { byDataId, byOpening, inner } from '@/lib/html/elements';
import type { PageRecord } from '@/types/content';

// Elementor ids around the shared blocks of the post layout
const RELATED = '503a512';
const CTA = '03f0ac8';
const DRAWING = { wide: '8e46b9a', phone: 'e780407' } as const;

export interface PostShared {
  reviews: string;
  faq: string;
  drawing: { wide: string; phone: string };
}

const cache = new Map<string, PostShared>();

export function postShared(from: string): PostShared {
  const done = cache.get(from);
  if (done) return done;
  const page = ({ ...mainPages, ...renoPages } as Record<string, PageRecord>)[from];
  if (!page) throw new Error(`content/templates/post-page.json: sharedFrom ${from} is not a captured page`);
  const html = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', `${page.id}.html`), 'utf8');
  const fail = (what: string) => new Error(`lib/data/postFragments.ts: no ${what} in ${from}`);
  const related = byDataId(html, RELATED);
  const cta = byDataId(html, CTA);
  if (!related || !cta) throw fail('related posts or call-to-action container');
  // the reviews wall is whatever sits between the related posts and the call-to-action
  const reviews = html.slice(html.indexOf(related) + related.length, html.indexOf(cta)).trim();
  const faq = byOpening(html.slice(html.indexOf(cta)), /<section class="imk-faq">/);
  const wide = byDataId(cta, DRAWING.wide);
  const phone = byDataId(cta, DRAWING.phone);
  if (!reviews || !faq || !wide || !phone) throw fail('reviews, questions or drawing');
  const shared = { reviews, faq, drawing: { wide: inner(wide).trim(), phone: inner(phone).trim() } };
  cache.set(from, shared);
  return shared;
}
