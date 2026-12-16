// The model pages' plan pieces built from data (types/model.ts) with the theme's classes: the floor plan photo and the
// plan cards of the related-plans row.
import { imgTag } from '@/lib/render/gallery';
import * as I from '@/lib/render/modelIcons';
import type { ModelCard, Model } from '@/types/model';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The floor plan photo, inside its image widget */
export const floorPlanImg = (plan: Model['floorPlan']) => imgTag(plan.photo, `attachment-full size-full wp-image-${plan.mediaId}`);

/** One plan card: photo with a second one shown on hover, name, size and rooms (laid out for computers and phones) */
export function modelCardHtml(card: ModelCard): string {
  const href = esc(card.href);
  const hover = `<img class="hover-image"${card.hover.loading ? ` loading="${card.hover.loading}"` : ''} src="${esc(card.hover.src)}"/>`;
  return (
    `<div class="model-card"><div class="model-image-wrapper"><a href="${href}">${imgTag(card.photo, 'attachment-full size-full wp-post-image')}${hover}</a></div>` +
    `<div class="model-details-wrapper"><a href="${href}">` +
    `<div class="model-title-wrapper"><h3 class="model-title">${esc(card.name)}</h3><div class="model-card-link">${I.PLAN_CARD_ARROW}</div></div>` +
    `<div class="model-meta-wrapper desktop"><div class="model-meta-left"><p>${I.PLAN_CARD_AREA}${esc(card.area)}</p></div>` +
    `<div class="model-meta-right"><p>${I.PLAN_CARD_BEDS}${esc(card.bedrooms)}</p><p>${I.PLAN_CARD_BATHS}${esc(card.bathrooms)}</p></div></div>` +
    `<div class="model-meta-wrapper mobile"><p>${I.PLAN_CARD_PHONE_AREA}${esc(card.area)}</p><p>${I.PLAN_CARD_PHONE_BEDS}${esc(card.bedrooms)}</p>` +
    `<p>${I.PLAN_CARD_PHONE_BATHS}${esc(card.bathrooms)}</p></div>` +
    '</a></div></div>'
  );
}

/** The inside of the related-plans shortcode widget */
export const modelRowInner = (cards: ModelCard[]) =>
  `<div class="elementor-shortcode"><div class="models-wrapper models-grid" id="models-grid">${cards.map(modelCardHtml).join('')}</div></div>`;
