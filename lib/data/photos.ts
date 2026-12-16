// Reading photo data (types/photo.ts) out of captured WordPress galleries and sliders. Each reader is checked by
// building the markup again from what it read (lib/render/gallery.ts): if one character differs, the build stops,
// so no photo, size or lightbox setting can be lost on the way from captured HTML to data.
import { attr } from '@/lib/html/elements';
import { galleryInner, sliderInner } from '@/lib/render/gallery';
import type { Gallery, GalleryPhoto, SizedPhoto } from '@/types/photo';

const ENTITY: Record<string, string> = { amp: '&', quot: '"', '#39': "'", lt: '<', gt: '>' };
const decode = (s: string) => s.replace(/&(amp|quot|#39|lt|gt);/g, (_, e: string) => ENTITY[e]!);
const num = (s: string | undefined) => (s !== undefined && /^\d+$/.test(s) ? Number(s) : NaN);

// Comments and the spacing between tags do not change the page (Reno pages were captured indented, with comments)
const markup = (html: string) => html.replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').replace(/\s+/g, ' ').trim();

function same(builtHtml: string, capturedHtml: string, where: string): void {
  const [built, captured] = [markup(builtHtml), markup(capturedHtml)];
  if (built === captured) return;
  let i = 0;
  while (built[i] === captured[i]) i++;
  throw new Error(`${where}: the photo data does not draw the captured markup again (first difference at ${i}: "${captured.slice(i, i + 80)}" vs "${built.slice(i, i + 80)}")`);
}

/** An Elementor gallery widget (as captured: the whole element) as data; `slideshow` is the widget's id */
export function readGallery(widget: string, slideshow: string, where: string): Gallery {
  const settings = attr(widget, 'data-settings') ?? '';
  const inner = widget.slice(widget.indexOf('>') + 1, widget.lastIndexOf('</')).trim();
  const photos: GalleryPhoto[] = [];
  for (const [item] of inner.matchAll(/<a class="e-gallery-item[\s\S]*?<\/a>/g)) {
    const link = item.match(/^<a\b[^>]*>/)![0];
    const image = item.match(/<div aria-label[^>]*>/)?.[0] ?? '';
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
  same(galleryInner(gallery, slideshow), inner, where);
  return gallery;
}

function readImages(html: string, cls: string): SizedPhoto[] {
  return [...html.matchAll(new RegExp(`<div class="${cls}">\\s*(<img\\b[^>]*>)`, 'g'))].map(([, tag]) => {
    const t = tag!;
    const srcset = attr(t, 'srcset');
    const sizes = attr(t, 'sizes');
    const loading = attr(t, 'loading');
    if (loading !== undefined && loading !== 'lazy' && loading !== 'eager') throw new Error(`unknown loading="${loading}" in ${t}`);
    return {
      src: decode(attr(t, 'src') ?? ''),
      width: num(attr(t, 'width')),
      height: num(attr(t, 'height')),
      alt: decode(attr(t, 'alt') ?? ''),
      ...(srcset !== undefined && { srcset: decode(srcset) }),
      ...(sizes !== undefined && { sizes: decode(sizes) }),
      ...(loading !== undefined && { loading }),
    };
  });
}

/** The slides and thumbnails of the theme's phone slider (the inside of its shortcode widget, as captured) */
export function readSlider(inner: string, where: string): { slides: SizedPhoto[]; thumbs: SizedPhoto[] } {
  const slides = readImages(inner, 'slide');
  const thumbs = readImages(inner, 'thumb');
  same(sliderInner(slides, thumbs), inner.trim(), where);
  return { slides, thumbs };
}
