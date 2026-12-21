// Elementor section 89ce5cc (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, FeaturedProject } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FeaturedHomeData } from './types';

export default function FeaturedHome({ s, c }: SectionProps<FeaturedHomeData>) {
  return (
    <Box id="89ce5cc" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <FeaturedProject id="96f8a39" eager={2} d={s.featured} c={c} />
    </Box>
  );
}
