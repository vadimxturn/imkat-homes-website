// A page's photos after an edit in the CMS: a photo that stays keeps its sizes and smaller copies; a new one takes the
// place, and the way of loading, of the photo that stood there.
import type { Gallery, GalleryPhoto, SizedPhoto } from '@/types/photo';

type Photo = { url: string; alt: string };

/** `was`: the address and description of each photo in `details` as an editor sees them */
function place<T extends { alt: string }>(details: T[], was: Photo[], now: Photo[], another: (at: T, photo: Photo) => T): T[] {
  return now.map((photo, i) => {
    const same = was.findIndex((w) => w.url === photo.url);
    if (same < 0) return another(details[Math.min(i, details.length - 1)]!, photo);
    return was[same]!.alt === photo.alt ? details[same]! : { ...details[same]!, alt: photo.alt };
  });
}
const isSame = (was: Photo[], now: Photo[]) => was.length === now.length && was.every((w, i) => w.url === now[i]!.url && w.alt === now[i]!.alt);

/** Another file: the size and smaller copies of the old one no longer apply */
export function anotherPhoto(at: SizedPhoto, { url, alt }: Photo): SizedPhoto {
  const { width: _w, height: _h, srcset: _s, sizes: _z, ...kept } = at;
  return { ...kept, src: url, alt };
}
/** The name the lightbox shows: the file's */
export const photoName = (url: string): string => decodeURIComponent(url.split('/').pop()!.replace(/\.\w+$/, '').replace(/%(?![0-9a-f]{2})/gi, ''));
const anotherInGallery = (at: GalleryPhoto, { url, alt }: Photo): GalleryPhoto => ({ ...at, id: 0, src: url, title: photoName(url), alt });

export function galleryWith(gallery: Gallery, now: Photo[]): Gallery {
  const was = gallery.photos.map((p) => ({ url: p.src, alt: p.alt }));
  return isSame(was, now) ? gallery : { ...gallery, photos: place(gallery.photos, was, now, anotherInGallery) };
}
/** The slider's large photos and its thumbnails; the thumbnails have the address, the large photos the description */
export function sliderWith({ slides, thumbs }: { slides: SizedPhoto[]; thumbs: SizedPhoto[] }, now: Photo[]) {
  const was = thumbs.map((t, i) => ({ url: t.src, alt: (slides[i] ?? t).alt }));
  return isSame(was, now) ? { slides, thumbs } : { slides: place(slides, was, now, anotherPhoto), thumbs: place(thumbs, was, now, anotherPhoto) };
}
