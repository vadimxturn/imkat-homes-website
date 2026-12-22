// The related-project cards under a project, built from data (types/project.ts) with the theme's classes: the row of
// large cards (computers) and the grid of small ones (phones), inside the shortcode widget.
import { imgTag } from '@/lib/render/gallery';
import * as I from '@/lib/render/projectIcons';
import type { RelatedCard } from '@/types/project';

/** The words of the cards (content/templates/project-page.json) */
export interface CardLabels {
  bedroom: string;
  bedrooms: string;
  bathroom: string;
  bathrooms: string;
  /** Accessible name of the phone card's arrow */
  view: string;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** A project's large card, also in the card lists (lib/data/projectCards.ts) */
export function largeCard(card: RelatedCard, words: CardLabels): string {
  const href = esc(card.href);
  return (
    `<div class="project-item"><div class="project-image"><a href="${href}">` +
    imgTag(card.photo, 'attachment-full size-full wp-post-image') +
    imgTag(card.hoverPhoto, 'hover-image wp-post-image') +
    `</a></div><div class="project-details-tab"><a href="${href}">` +
    `<div class="project-title-tab"><h2 class="project-title">${esc(card.name)}</h2>${I.CARD_ARROW}</div>` +
    `<div class="project-location">${I.CARD_PIN}<p>${esc(card.location)}</p></div>` +
    `<div class="project-meta"><div class="project-area">${I.CARD_AREA}<p>${esc(card.area)}</p></div>` +
    `<div class="bedroom">${I.CARD_BEDS}<p>${count(card.bedrooms, words.bedroom, words.bedrooms)}</p></div>` +
    `<div class="bathroom">${I.CARD_BATHS}<p>${count(card.bathrooms, words.bathroom, words.bathrooms)}</p></div></div>` +
    '</a></div></div>'
  );
}

function small(card: RelatedCard, words: CardLabels): string {
  const href = esc(card.href);
  return (
    `<div class="project-item-mg"><div class="project-image-mg"><a href="${href}">${imgTag(card.phonePhoto, 'attachment-medium size-medium wp-post-image')}</a></div>` +
    `<div class="project-details-mg"><div class="project-title-row-mg"><h3 class="project-title-mg"><a href="${href}">${esc(card.name)}</a></h3>` +
    `<a aria-label="${esc(words.view)}" class="project-arrow-mg" href="${href}">${I.CARD_PHONE_ARROW}</a></div>` +
    `<div class="project-location-mg">${I.CARD_PHONE_PIN}<p>${esc(card.location)}</p></div>` +
    `<div class="project-meta-mg"><span class="meta-item-mg">${I.CARD_PHONE_AREA}${esc(card.area)}</span>` +
    `<span class="meta-item-mg">${I.CARD_PHONE_BEDS}${card.bedrooms}</span><span class="meta-item-mg">${I.CARD_PHONE_BATHS}${card.bathrooms}</span></div>` +
    '</div></div>'
  );
}

/** The inside of the related-projects shortcode widget */
export function relatedCardsInner(cards: RelatedCard[], words: CardLabels): string {
  return (
    '<div class="elementor-shortcode">' +
    `<div class="projects-wrapper related-projects-wrapper">${cards.map((c) => largeCard(c, words)).join('')}</div>` +
    `<div class="projects-wrapper-new layout-mobile-grid related-projects-wrapper-mobile">${cards.map((c) => small(c, words)).join('')}</div>` +
    '</div>'
  );
}
