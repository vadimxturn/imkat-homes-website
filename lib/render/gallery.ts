// The markup of photo galleries, built from photo data (types/photo.ts) with Elementor's and the theme's classes, so
// the gallery and lightbox scripts and the CSS work unchanged. Returned as HTML: it then goes through the same
// polishing as every captured piece (smaller copies for phones, lazy loading).
import type { Gallery, GalleryPhoto, SizedPhoto } from '@/types/photo';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Elementor's lightbox link: its settings as JSON (slashes escaped, as PHP writes them), in base64, in a URL
function lightboxHash(photo: GalleryPhoto, slideshow: string): string {
  const json = JSON.stringify({ id: photo.id, url: photo.src, slideshow }).replace(/\//g, '\\/');
  const settings = Buffer.from(json, 'utf8').toString('base64').replace(/=/g, '%3D');
  return `#elementor-action%3Aaction%3Dlightbox%26settings%3D${settings}`;
}

/** Whether the gallery's Elementor settings ask for the darkening layer drawn on hover */
const hasOverlay = (settings: string): boolean => (JSON.parse(settings || '{}') as { overlay_background?: string }).overlay_background === 'yes';

/** The inside of an Elementor gallery widget; `slideshow` is the widget's id, which groups its photos in the lightbox */
export function galleryInner({ photos, settings }: Gallery, slideshow: string): string {
  const overlay = hasOverlay(settings);
  const items = photos.map(
    (photo) =>
      `<a class="e-gallery-item elementor-gallery-item elementor-animated-content" data-e-action-hash="${lightboxHash(photo, slideshow)}" data-elementor-lightbox-slideshow="${slideshow}" data-elementor-lightbox-title="${esc(photo.title)}" data-elementor-open-lightbox="yes" href="${esc(photo.src)}">\n` +
      `<div aria-label="${esc(photo.alt)}" class="e-gallery-image elementor-gallery-item__image" data-height="${photo.height}" data-thumbnail="${esc(photo.src)}" data-width="${photo.width}" role="img"></div>\n` +
      (overlay ? '<div class="elementor-gallery-item__overlay"></div>\n' : '') +
      '</a>',
  );
  return `<div class="elementor-gallery__container">\n${items.join('\n')}\n</div>`;
}

/** An <img> of a photo with its copies, attributes in the order WordPress writes them */
export function imgTag(photo: SizedPhoto, className: string): string {
  const attrs = [
    `alt="${esc(photo.alt)}"`,
    `class="${className}"`,
    photo.decoding ? `decoding="${photo.decoding}"` : '',
    photo.loading === 'eager' || photo.first ? 'fetchpriority="high"' : '',
    photo.height !== undefined ? `height="${photo.height}"` : '',
    photo.loading ? `loading="${photo.loading}"` : '',
    photo.sizes !== undefined ? `sizes="${esc(photo.sizes)}"` : '',
    `src="${esc(photo.src)}"`,
    photo.srcset !== undefined ? `srcset="${esc(photo.srcset)}"` : '',
    photo.width !== undefined ? `width="${photo.width}"` : '',
  ];
  return `<img ${attrs.filter(Boolean).join(' ')}/>`;
}
const img = (photo: SizedPhoto, size: 'large' | 'full') => imgTag(photo, `attachment-${size} size-${size}`);

/** The inside of the phone slider's shortcode: large slides above, full-size thumbnails below */
export function sliderInner(slides: SizedPhoto[], thumbs: SizedPhoto[]): string {
  const list = (cls: string, photos: SizedPhoto[], size: 'large' | 'full') => photos.map((p) => `<div class="${cls}">\n${img(p, size)} </div>`).join('\n');
  return (
    '<div class="elementor-shortcode">\n<div class="project-gallery">\n' +
    `<div class="project-slider-main">\n${list('slide', slides, 'large')}\n</div>\n` +
    `<div class="project-slider-thumbs">\n${list('thumb', thumbs, 'full')}\n</div>\n` +
    '</div>\n</div>'
  );
}
