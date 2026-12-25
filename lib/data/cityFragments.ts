// Pieces of the city pages that are still captured HTML: model and project cards, the questions
// and the reviews. They are shared by every city page (and by other pages), so they are read once here. They become
// components of their own when their page types are converted (docs/rebuild-plan.md).
import fs from 'node:fs';
import path from 'node:path';
import { reviewsSection } from '@/lib/reviews';
import mainCards from '@/public/wp/cards.json';
import renoCards from '@/public/wp/reno/cards.json';
import { allCities } from '@/lib/data/cities';
import { isTakenOff } from '@/lib/takenOff.mjs';
import type { City } from '@/types/city';
import type { SiteId } from '@/types/content';
import { withMainPhone } from '@/lib/text/phone';

// The city page whose shared sections (questions, model cards) the template reuses. Only the city pages that are
// not on the live site are still drawn by the template; the others are copies of live (content/wp/recaptured.json).
const REFERENCE = 'content/overrides/_global/city-template-reference.html (Auburn before 2026-12-17)';
const CARDS: Record<SiteId, { projects: { href: string; html: string }[] }> = { main: mainCards, reno: renoCards };
const SHOWN = 6;

const read = (...parts: string[]) => withMainPhone(fs.readFileSync(path.join(process.cwd(), 'content', ...parts), 'utf8'));

function cut(html: string, from: string, to: string, where: string): string {
  const start = html.indexOf(from);
  const end = html.indexOf(to, start);
  if (start < 0 || end < 0) throw new Error(`${where}: "${from}" not found in the reference city page ${REFERENCE}`);
  return html.slice(start, end);
}

interface Shared {
  models: string;
  faq: string;
  reviews: string;
}

let shared: Shared | undefined;
export function sharedPieces(): Shared {
  if (shared) return shared;
  // the stored Auburn page as it was before it was copied again from live (2026-12-17, tools/recapture.py)
  const page = read('overrides', '_global', 'city-template-reference.html');
  // both pieces end with the inner wrapper of their section
  const closeWrapper = /\s*<\/div>\s*$/;
  shared = {
    models: cut(page, '<div class="models-wrapper models-grid city-models">', '</section>', 'models').replace(closeWrapper, ''),
    faq: page.match(/<section[^>]*class="imk-faq"[\s\S]*?<\/section>/)?.[0] ?? '',
    reviews: reviewsSection(),
  };
  return shared;
}

// The town a project card names ("Penryn CA", "Fair Oaks, CA" → "penryn", "fair oaks")
function cardTown(html: string): string {
  const location = html.match(/<div class="project-location">([\s\S]*?)<\/div>/)?.[1] ?? '';
  return location.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().replace(/,?\s+[A-Z]{2}$/, '').toLowerCase();
}

/** Six project cards; on the main site, projects built in the city's county come first */
export function projectCards(city: City): string {
  const cards = CARDS[city.site].projects.filter((c) => !isTakenOff(c.href));
  if (city.site !== 'main') return cards.slice(0, SHOWN).map((c) => c.html).join('');
  const towns = new Set(allCities().filter((c) => c.site === 'main' && c.county === city.county).map((c) => c.name.toLowerCase()));
  const near = cards.filter((c) => towns.has(cardTown(c.html)));
  return [...near, ...cards.filter((c) => !near.includes(c))].slice(0, SHOWN).map((c) => c.html).join('');
}
