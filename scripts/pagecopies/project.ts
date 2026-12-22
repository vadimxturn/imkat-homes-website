// Reads a finished project copied from live (Elementor layout 7233) for scripts/extract-copies.mjs. Each part is
// drawn again from what was read and compared, so the script stops on anything the data would lose.
import { attr, byDataId, decode, inner, plain } from '@/lib/html/elements';
import { heroPhotoOf } from './heroPhoto';
import { readProject } from './projectValues.mjs';
import { readGallery, readImg, readSlider } from '@/lib/data/photos';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { planCardHtml, videoWidget } from '@/lib/render/projectParts';
import { relatedCardsInner, type CardLabels } from '@/lib/render/relatedCards';
import type { PagePath } from '@/types/content';
import type { ProjectCopy } from '@/types/pageCopy';
import type { PlanCard, ProjectVideo, RelatedCard } from '@/types/project';

// Elementor ids of the parts of the project layout (WordPress template 7233)
const PART = {
  title: '3b77106',
  coverGallery: 'ce1fb7e',
  count: '39fb976',
  slider: 'b2f6e89',
  modelCard: 'f4dd283',
  details: '86b0435',
  tour: '08f5ffc',
  video: '0f8b416',
  gallery: '8cf8557',
  related: '45c9319',
  hero: '0d9131e',
} as const;
const LAYOUT = 'elementor-7233';
const textOf = (html: string | undefined) => (html === undefined ? undefined : plain(inner(html)) || undefined);

/** What content/page-copies/projects/ keeps of a project page copied from live, or undefined when it is not one */
export function readProjectCopy(p: PagePath, id: string, html: string): ProjectCopy | undefined {
  const rootClass = attr(html.match(/<div\b[^>]*>/)?.[0] ?? '', 'class');
  const title = byDataId(html, PART.title)?.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  const cover = byDataId(html, PART.coverGallery);
  const count = textOf(byDataId(html, PART.count))?.match(/VIEW ALL (\d+) PHOTOS/)?.[1];
  const slider = byDataId(html, PART.slider);
  const modelCard = byDataId(html, PART.modelCard)?.match(/<div class="elementor-shortcode">([\s\S]*)<\/div>\s*<\/div>$/)?.[1];
  const details = byDataId(html, PART.details);
  const tour = byDataId(html, PART.tour);
  const gallery = byDataId(html, PART.gallery);
  const related = byDataId(html, PART.related);
  if (!rootClass?.includes(LAYOUT) || !title || !cover || !count || !slider || modelCard === undefined || !details || !tour || !gallery || !related) return undefined;
  const video = byDataId(html, PART.video);
  const was = readProject(html);
  if (!was) return undefined;
  // the page says how many photos its gallery has
  if (Number(count) !== was.gallery.length) throw new Error(`${p}: "VIEW ALL ${count} PHOTOS", but the gallery has ${was.gallery.length}`);
  const videoCover = video && readVideo(video, `${p} video`).cover;
  return {
    path: p,
    id,
    rootClass,
    was: { title: was.title, location: was.location, area: was.area, bedrooms: was.bedrooms, bathrooms: was.bathrooms },
    heroPhoto: heroPhotoOf(html, PART.hero),
    cover: readGallery(cover, PART.coverGallery, `${p} cover`),
    slider: readSlider(inner(slider).trim(), `${p} slider`),
    gallery: readGallery(gallery, PART.gallery, `${p} gallery`),
    ...(videoCover && { videoCoverId: videoCover.id }),
    planCard: readPlanCard(modelCard, `${p} plan card`),
    related: readRelated(inner(related).trim(), `${p} related cards`),
  };
}

// The video widget's settings hold the YouTube address and the cover photo
function readVideo(widget: string, where: string): ProjectVideo {
  const settings = JSON.parse(decode(attr(widget, 'data-settings') ?? '{}')) as { youtube_url?: string; image_overlay?: { id?: number | ''; url?: string } };
  const { youtube_url: youtubeUrl, image_overlay: cover } = settings;
  if (!youtubeUrl) throw new Error(`${where}: video without its YouTube address`);
  const video: ProjectVideo = { youtubeUrl, ...(typeof cover?.id === 'number' && cover.url && { cover: { id: cover.id, src: cover.url } }) };
  sameMarkup(videoWidget(video), widget, where);
  return video;
}

// The plan card, checked against the captured one with the heading it had there
function readPlanCard(html: string, where: string): PlanCard | undefined {
  if (!html.trim()) return undefined;
  const text = (re: RegExp) => plain(html.match(re)?.[1] ?? '');
  const facts = [...html.matchAll(/<span>\s*<svg[\s\S]*?<\/svg>([\s\S]*?)<\/span>/g)].map((m) => plain(m[1] ?? ''));
  const img = html.match(/<div class="adu-image">\s*(<img\b[^>]*>)/)?.[1] ?? '';
  const loading = attr(img, 'loading');
  const card: PlanCard = {
    href: attr(html.match(/<a\b[^>]*>/)?.[0] ?? '', 'href') ?? '',
    name: text(/<h3>([\s\S]*?)<\/h3>/),
    photo: { src: attr(img, 'src') ?? '', alt: plain(attr(img, 'alt') ?? ''), ...(loading === 'lazy' && { loading }) },
    area: facts[0] ?? '',
    bedrooms: facts[1] ?? '',
    bathrooms: facts[2] ?? '',
  };
  sameMarkup(planCardHtml(card, text(/<div class="adu-project-model-header">([\s\S]*?)<\/div>/)), html, where);
  return card;
}

// How WordPress worded the cards: always "Bedroom" (the template words "2 Bedrooms" properly), for the check only
const WORDPRESS_CARD_WORDS: CardLabels = { bedroom: 'Bedroom', bedrooms: 'Bedroom', bathroom: 'Bathroom', bathrooms: 'Bathrooms', view: 'View project' };

// The related cards: each project's facts are read once from its large card and its photo from the small one; drawing
// both again must give the captured markup
function readRelated(inner: string, where: string): RelatedCard[] {
  const large = [...inner.matchAll(/<div class="project-item">[\s\S]*?<div class="bathroom">[\s\S]*?<\/a>\s*<\/div>\s*<\/div>/g)].map((m) => m[0]);
  const small = [...inner.matchAll(/<div class="project-item-mg">[\s\S]*?<div class="project-meta-mg">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g)].map((m) => m[0]);
  if (large.length !== small.length) throw new Error(`${where}: ${large.length} large cards but ${small.length} small ones`);
  const cards = large.map((card, i): RelatedCard => {
    const p = (cls: string) => plain(card.match(new RegExp(`<div class="${cls}">[\\s\\S]*?<p>([\\s\\S]*?)<\\/p>`))?.[1] ?? '');
    const imgs = card.match(/<img\b[^>]*>/g) ?? [];
    const number = (text: string) => Number(text.match(/^\d+/)?.[0] ?? NaN);
    return {
      href: attr(card.match(/<a\b[^>]*>/)?.[0] ?? '', 'href') ?? '',
      name: plain(card.match(/<h2 class="project-title">([\s\S]*?)<\/h2>/)?.[1] ?? ''),
      location: p('project-location'),
      area: p('project-area'),
      bedrooms: number(p('bedroom')),
      bathrooms: number(p('bathroom')),
      photo: readImg(imgs[0] ?? ''),
      hoverPhoto: readImg(imgs[1] ?? ''),
      phonePhoto: readImg(small[i]!.match(/<img\b[^>]*>/)?.[0] ?? ''),
    };
  });
  sameMarkup(relatedCardsInner(cards, WORDPRESS_CARD_WORDS), inner, where);
  return cards;
}
