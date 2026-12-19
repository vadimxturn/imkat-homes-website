// Photos as data: what a gallery or slider needs to draw a photo, the same whether it comes from a captured page or,
// later, from the CMS.

/** One photo of an Elementor gallery (opens in the lightbox) */
export interface GalleryPhoto {
  /** WordPress media id, sent to the lightbox */
  id: number;
  /** The full-size file */
  src: string;
  width: number;
  height: number;
  /** Shown in the lightbox */
  title: string;
  alt: string;
}

/** An Elementor gallery widget: its settings (columns, spacing, lightbox) and photos */
export interface Gallery {
  /** The widget's data-settings JSON, as Elementor wrote it */
  settings: string;
  photos: GalleryPhoto[];
}

/** A photo drawn as an <img> with its smaller copies */
export interface SizedPhoto {
  src: string;
  /** Left out where the page gives no size (the photo's own size is used) */
  width?: number;
  height?: number;
  alt: string;
  /** The copies of the file and when each is used */
  srcset?: string;
  sizes?: string;
  /** When the browser loads it: "lazy" when it comes near, "eager" at once and first (the first slide); left out, the
   *  browser decides */
  loading?: 'lazy' | 'eager';
  /** Downloaded before the other photos (fetchpriority="high"); an "eager" one always is */
  first?: true;
  /** Decoded off the main thread (decoding="async"); left out, the browser decides */
  decoding?: 'async';
}
