// Plan cards as data (types/model.ts): read from the captured cards, each drawn again and compared, so the build stops
// on any card the data does not describe. The main site's cards come from public/wp/cards.json.
import cardList from '@/public/wp/cards.json';
import { attr, decode, plain } from '@/lib/html/elements';
import { readImg } from '@/lib/data/photos';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { modelCardHtml } from '@/lib/render/modelParts';
import type { ModelCard } from '@/types/model';

/** The plan card in this markup (one <div class="model-card">) */
export function readModelCard(html: string, where: string): ModelCard {
  const imgs = html.match(/<img\b[^>]*>/g) ?? [];
  const hoverTag = imgs[1] ?? '';
  const hoverLoading = attr(hoverTag, 'loading');
  if (hoverLoading !== undefined && hoverLoading !== 'lazy') throw new Error(`${where}: unknown loading="${hoverLoading}" on the hover photo`);
  const texts = [...html.matchAll(/<p>\s*<svg[\s\S]*?<\/svg>([\s\S]*?)<\/p>/g)].map((m) => plain(m[1]!));
  const card: ModelCard = {
    href: decode(attr(html.match(/<a\b[^>]*>/)?.[0] ?? '', 'href') ?? ''),
    name: plain(html.match(/<h3 class="model-title">([\s\S]*?)<\/h3>/)?.[1] ?? ''),
    area: texts[0] ?? '',
    bedrooms: texts[1] ?? '',
    bathrooms: texts[2] ?? '',
    photo: readImg(imgs[0] ?? ''),
    hover: { src: decode(attr(hoverTag, 'src') ?? ''), ...(hoverLoading && { loading: hoverLoading }) },
  };
  sameMarkup(modelCardHtml(card), html, where);
  return card;
}

/** Every plan card in this markup, in order */
export const readModelCards = (html: string, where: string): ModelCard[] =>
  (html.match(/<div class="model-card">[\s\S]*?<div class="model-meta-wrapper mobile">[\s\S]*?<\/a>\s*<\/div>\s*<\/div>/g) ?? []).map((card, i) =>
    readModelCard(card, `${where}, card ${i + 1}`),
  );

let main: Map<string, ModelCard> | undefined;

/** The main site's card of the plan at this address (public/wp/cards.json) */
export function modelCard(href: string): ModelCard {
  main ??= new Map(cardList.models.map(({ href, html }) => [href, readModelCard(html, `public/wp/cards.json ${href}`)]));
  const card = main.get(href);
  if (!card) throw new Error(`public/wp/cards.json has no plan card for ${href}`);
  return card;
}
