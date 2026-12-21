// Reading photo data (types/photo.ts) out of captured WordPress galleries and sliders. Each reader is checked by
// building the markup again from what it read (lib/render/gallery.ts): if one character differs, the build stops,
// so no photo, size or lightbox setting can be lost on the way from captured HTML to data.
import { attr } from '@/lib/html/elements';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { galleryInner, sliderInner } from '@/lib/render/gallery';
import type { Gallery, GalleryPhoto, SizedPhoto } from '@/types/photo';

const ENTITY: Record<string, string> = { amp: '&', quot: '"', '#39': "'", lt: '<', gt: '>' };
const decode = (s: string) => s.replace(/&(amp|quot|#39|lt|gt);/g, (_, e: string) => ENTITY[e]!);
const num = (s: string | undefined) => (s !== undefined && /^\d+$/.test(s) ? Number(s) : NaN);

/** An Elementor gallery widget (as captured: the whole element) as data; `slideshow` is the widget's id */
export function readGallery(widget: string, slideshow: string, where: string): Gallery {
  const settings = attr(widget, 'data-settings') ?? '';
  const inner = widget.slice(widget.indexOf('>') + 1, widget.lastIndexOf('</')).trim();
  const photos: GalleryPhoto[] = [];
  for (const [item] of inner.matchAll(/<a\b[^>]*class="e-gallery-item[\s\S]*?<\/a>/g)) {
    const link = item.match(/^<a\b[^>]*>/)![0];
    const image = item.match(/<div\b[^>]*aria-label[^>]*>/)?.[0] ?? '';
    const settings = attr(link, 'data-e-action-hash')?.match(/settings%3D([A-Za-z0-9+/]+(?:%3D)*)$/)?.[1];
    const lightbox = settings ? (JSON.parse(Buffer.from(settings.replace(/%3D/g, '='), 'base64').toString('utf8')) as { id?: number }) : {};
    photos.push({
      id: lightbox.id ?? NaN,
      src: decode(attr(link, 'href') ?? ''),
      width: num(attr(image, 'data-width')),
      height: num(attr(image, 'data-height')),
      title: decode(attr(link, 'data-elementor-lightbox-title') ?? ''),
      alt: decode(attr(image, 'aria-label') ?? ''),
    });
  }
  const gallery = { settings: decode(settings), photos };
  sameMarkup(galleryInner(gallery, slideshow), inner, where);
  return gallery;
}

/** The photo of an <img> tag: file, size, copies and loading */
export function readImg(tag: string): SizedPhoto {
  const srcset = attr(tag, 'srcset');
  const sizes = attr(tag, 'sizes');
  const loading = attr(tag, 'loading');
  if (loading !== undefined && loading !== 'lazy' && loading !== 'eager') throw new Error(`unknown loading="${loading}" in ${tag}`);
  const decoding = attr(tag, 'decoding');
  if (decoding !== undefined && decoding !== 'async') throw new Error(`unknown decoding="${decoding}" in ${tag}`);
  const width = attr(tag, 'width');
  const height = attr(tag, 'height');
  return {
    src: decode(attr(tag, 'src') ?? ''),
    ...(width !== undefined && { width: num(width) }),
    ...(height !== undefined && { height: num(height) }),
    alt: decode(attr(tag, 'alt') ?? ''),
    ...(srcset !== undefined && { srcset: decode(srcset) }),
    ...(sizes !== undefined && { sizes: decode(sizes) }),
    ...(loading !== undefined && { loading }),
    ...(loading !== 'eager' && attr(tag, 'fetchpriority') === 'high' && { first: true as const }),
    ...(decoding !== undefined && { decoding }),
  };
}

const readImages = (html: string, cls: string): SizedPhoto[] =>
  [...html.matchAll(new RegExp(`<div class="${cls}">\\s*(<img\\b[^>]*>)`, 'g'))].map(([, tag]) => readImg(tag!));

/** The slides and thumbnails of the theme's phone slider (the inside of its shortcode widget, as captured) */
export function readSlider(inner: string, where: string): { slides: SizedPhoto[]; thumbs: SizedPhoto[] } {
  const slides = readImages(inner, 'slide');
  const thumbs = readImages(inner, 'thumb');
  sameMarkup(sliderInner(slides, thumbs), inner.trim(), where);
  return { slides, thumbs };
}
