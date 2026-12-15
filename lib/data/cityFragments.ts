// Pieces of the city pages that are still captured HTML: model and project cards, the cost calculator, the questions
// and the reviews. They are shared by every city page (and by other pages), so they are read once here. They become
// components of their own when their page types are converted (docs/rebuild-plan.md).
import fs from 'node:fs';
import path from 'node:path';
import pages from '@/content/wp/pages.json';
import mainCards from '@/public/wp/cards.json';
import renoCards from '@/public/wp/reno/cards.json';
import { allCities } from '@/lib/data/cities';
import type { City } from '@/types/city';
import type { SiteId } from '@/types/content';

// The city page whose shared sections (calculator, questions, model cards) the others reuse
const REFERENCE = '/cities/auburn-adu-builder/';
const CARDS: Record<SiteId, { projects: { html: string }[] }> = { main: mainCards, reno: renoCards };
const SHOWN = 6;

const read = (...parts: string[]) => fs.readFileSync(path.join(process.cwd(), 'content', ...parts), 'utf8');

function cut(html: string, from: string, to: string, where: string): string {
  const start = html.indexOf(from);
  const end = html.indexOf(to, start);
  if (start < 0 || end < 0) throw new Error(`${where}: "${from}" not found in the reference city page ${REFERENCE}`);
  return html.slice(start, end);
}

interface Shared {
  models: string;
  calculator: string;
  faq: string;
  reviews: string;
}

let shared: Shared | undefined;
export function sharedPieces(): Shared {
  if (shared) return shared;
  const reference = (pages as Record<string, { id: string }>)[REFERENCE];
  if (!reference) throw new Error(`lib/data/cityFragments.ts: reference city page ${REFERENCE} is missing from content/wp/pages.json`);
  const page = read('wp', 'html', `${reference.id}.html`);
  // both pieces end with the inner wrapper of their section
  const closeWrapper = /\s*<\/div>\s*$/;
  shared = {
    models: cut(page, '<div class="models-wrapper models-grid city-models">', '</section>', 'models').replace(closeWrapper, ''),
    calculator: cut(page, '<div class="imk-city-calc">', '</section>', 'calculator').replace(closeWrapper, '').replace('<div class="imk-city-calc">', '').replace(closeWrapper, ''),
    faq: page.match(/<section[^>]*class="imk-faq"[\s\S]*?<\/section>/)?.[0] ?? '',
    reviews: read('overrides', '_global', 'reviews.html').trim(),
  };
  return shared;
}

/** The calculator, started on `county` (when it is in the list), with `first` counties at the top */
export function calculatorFor(html: string, county?: string, first: string[] = []): string {
  if (!county && !first.length) return html;
  return html.replace(/(<select[^>]*data-county[^>]*>)([\s\S]*?)(<\/select>)/, (_, open: string, options: string, close: string) => {
    const all = (options.match(/<option[\s\S]*?<\/option>/g) ?? []).map((o) => o.replace(/ selected(="[^"]*")?/, ''));
    const name = (o: string) => o.replace(/<[^>]+>/g, '').trim();
    const sorted = [...all.filter((o) => first.includes(name(o))), ...all.filter((o) => !first.includes(name(o)))];
    return open + sorted.map((o) => (name(o) === county ? o.replace('<option', '<option selected=""') : o)).join('') + close;
  });
}

// The town a project card names ("Penryn CA", "Fair Oaks, CA" → "penryn", "fair oaks")
function cardTown(html: string): string {
  const location = html.match(/<div class="project-location">([\s\S]*?)<\/div>/)?.[1] ?? '';
  return location.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().replace(/,?\s+[A-Z]{2}$/, '').toLowerCase();
}

/** Six project cards; on the main site, projects built in the city's county come first */
export function projectCards(city: City): string {
  const cards = CARDS[city.site].projects;
  if (city.site !== 'main') return cards.slice(0, SHOWN).map((c) => c.html).join('');
  const towns = new Set(allCities().filter((c) => c.site === 'main' && c.county === city.county).map((c) => c.name.toLowerCase()));
  const near = cards.filter((c) => towns.has(cardTown(c.html)));
  return [...near, ...cards.filter((c) => !near.includes(c))].slice(0, SHOWN).map((c) => c.html).join('');
}
