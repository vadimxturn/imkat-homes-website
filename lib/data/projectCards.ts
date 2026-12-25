// The project cards of public/wp/cards.json and public/wp/reno/cards.json ("Load more", the bedroom filter, related
// projects), with a card for every project made in the CMS (lib/data/newEntries.ts) and without the ones taken off.
import { NEW_PROJECTS_AT, newestProjects } from '@/lib/data/newEntries';
import { largeCard } from '@/lib/render/relatedCards';
import { isTakenOff } from '@/lib/takenOff.mjs';
import type { SiteId } from '@/types/content';

export interface ListedCard {
  href: string;
  html: string;
}
const WORDS = { bedroom: 'Bedroom', bedrooms: 'Bedroom', bathroom: 'Bathroom', bathrooms: 'Bathrooms', view: 'View project' };

export function withNewProjects(all: ListedCard[], site: SiteId): ListedCard[] {
  const cards = all.filter((c) => !isTakenOff(c.href));
  const added = newestProjects(site).map((p) => {
    const photo = { src: p.topPhotos[0]!.url, alt: p.topPhotos[0]!.alt || p.title, loading: 'lazy' as const };
    const card = { href: p.path, name: p.title, location: p.location, area: p.area, bedrooms: Number(p.bedrooms), bathrooms: Number(p.bathrooms), photo, hoverPhoto: photo, phonePhoto: photo };
    return { href: p.path, html: largeCard(card, WORDS) };
  });
  const at = NEW_PROJECTS_AT[site];
  return added.length ? [...cards.slice(0, at), ...added, ...cards.slice(at)] : cards;
}
