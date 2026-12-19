// Elementor section 8b4825f (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, FeaturedProject } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FeaturedPhotosData } from './types';

export default function FeaturedPhotos({ s, c }: SectionProps<FeaturedPhotosData>) {
  return (
    <Box id="8b4825f" cls="e-con-full e-flex e-con e-parent" c={c}>
      <FeaturedProject id="102e046" d={s.featured} c={c} />
    </Box>
  );
}
