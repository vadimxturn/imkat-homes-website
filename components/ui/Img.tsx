import { copies, PAGE } from '@/lib/images';

interface ImgProps {
  src: string;
  alt: string;
  className?: string;
  /** The hero photo loads first; everything else when the visitor gets near it */
  priority?: boolean;
  /** How wide the photo is drawn, for choosing a copy; full page width by default */
  sizes?: string;
  width?: number;
  height?: number;
}

/** A photo that lets phones download a smaller copy (content/extra/image-sizes.json) */
export default function Img({ src, alt, className, priority = false, sizes = PAGE, width, height }: ImgProps) {
  const srcSet = copies(src) || undefined;
  return (
    <img
      className={className}
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      fetchPriority={priority ? 'high' : undefined}
      loading={priority ? undefined : 'lazy'}
    />
  );
}
