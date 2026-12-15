import { phoneSizes } from '@/lib/images';
import type { PostImage as Image } from '@/types/post';

const LARGE = 1024;

/** WordPress's 1024-pixel copy of a photo, for cards; the photo itself when it has no such copy */
export function largeCopy(image: Image): Image {
  const entry = image.srcSet?.split(',').map((s) => s.trim().split(/\s+/)).find(([, w]) => w === `${LARGE}w`);
  if (!entry || image.width <= LARGE) return image;
  return { ...image, src: entry[0]!, width: LARGE, height: Math.round((image.height * LARGE) / image.width), sizes: `(max-width: ${LARGE}px) 100vw, ${LARGE}px` };
}

interface Props {
  image: Image;
  className: string;
  /** The photo at the top of a post loads first */
  priority?: boolean;
}

export default function PostImage({ image, className, priority = false }: Props) {
  const sizes = image.srcSet && image.sizes ? phoneSizes(image.sizes) : undefined;
  return (
    <img
      alt={image.alt}
      className={className}
      decoding={priority ? undefined : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      height={image.height}
      loading={priority ? undefined : 'lazy'}
      sizes={sizes}
      src={image.src}
      srcSet={image.srcSet}
      width={image.width}
    />
  );
}
