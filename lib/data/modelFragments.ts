// Blocks every model page of a site shows word for word, still captured: the 3D designer, the resources, the reviews,
// the closing call-to-action and the questions. Read once from the site's reference model ("sharedFrom" in
// content/templates/model-page.json). The designer and closing blocks link to the plan in the 3D tool: the reference
// plan's link becomes {designer}, which each page fills with its own.
// shortcut: the designer and closing blocks are captured HTML with one link filled in; convert them to components
// when their text should be editable in the CMS.
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import renoPages from '@/content/wp/pages-reno.json';
import { byOpening, elementAt, inner } from '@/lib/html/elements';
import type { PageRecord } from '@/types/content';

export const DESIGNER_TOKEN = '{designer}';

export interface ModelShared {
  designer: string;
  resources: string;
  reviews: string;
  cta: string;
  /** The whole questions block as captured (pages without questions of their own) */
  faq: string;
  /** The captured questions, each one <details> element (none when the block has no plain list) */
  questions: string[];
}

// The blocks of the layout in page order; the first three are the plan's own, "related" too
const ORDER = ['hero', 'overview', 'styles', 'designer', 'resources', 'reviews', 'cta', 'related', 'faq'] as const;
const IDS: Partial<Record<(typeof ORDER)[number], string>> = { designer: '797534c', resources: 'ba4f48b', cta: 'fd5efc9', related: '2c57f2b' };

const cache = new Map<string, ModelShared>();

function topLevel(root: string): string[] {
  const blocks: string[] = [];
  for (let rest = inner(root); ; ) {
    const at = rest.search(/<[a-z]/i);
    if (at < 0) return blocks;
    const block = elementAt(rest, at);
    if (!block) return blocks;
    blocks.push(block);
    rest = rest.slice(at + block.length);
  }
}

export function modelShared(from: string): ModelShared {
  const done = cache.get(from);
  if (done) return done;
  const page = ({ ...mainPages, ...renoPages } as Record<string, PageRecord>)[from];
  if (!page) throw new Error(`content/templates/model-page.json: sharedFrom ${from} is not a captured page`);
  const html = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', `${page.id}.html`), 'utf8');
  const fail = (what: string) => new Error(`lib/data/modelFragments.ts: ${what} in ${from}`);
  const root = elementAt(html, html.indexOf('<div'));
  const blocks = root ? topLevel(root) : [];
  if (blocks.length !== ORDER.length) throw fail(`${blocks.length} blocks instead of ${ORDER.length}`);
  const block = (name: (typeof ORDER)[number]) => {
    const found = blocks[ORDER.indexOf(name)]!;
    if (IDS[name] && !found.includes(`data-id="${IDS[name]}"`)) throw fail(`no ${name} block where it belongs`);
    return found;
  };
  const designerHref = block('hero').match(/https:\/\/contradovip\.com\/[^"]+/)?.[0];
  if (!designerHref) throw fail('no 3D designer link');
  const withToken = (name: 'designer' | 'cta') => {
    const found = block(name);
    if (!found.includes(designerHref)) throw fail(`no 3D designer link in the ${name} block`);
    return found.split(designerHref).join(DESIGNER_TOKEN);
  };
  const faq = block('faq');
  const list = byOpening(faq, /<div class="imk-faq__list">/);
  const questions: string[] = [];
  for (let rest = list ? inner(list) : ''; ; ) {
    const at = rest.search(/<details\b/);
    if (at < 0) break;
    const item = elementAt(rest, at)!;
    questions.push(item);
    rest = rest.slice(at + item.length);
  }
  const shared = { designer: withToken('designer'), resources: block('resources'), reviews: block('reviews'), cta: withToken('cta'), faq, questions };
  cache.set(from, shared);
  return shared;
}
