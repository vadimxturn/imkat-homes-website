// Elementor section 426f3964 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, LandingReviews } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { GiveawayReviewsData } from './types';

export default function GiveawayReviews({ s, c }: SectionProps<GiveawayReviewsData>) {
  return (
    <Box id="426f3964" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <LandingReviews id="27f64702" eager={1} d={s.reviews} c={c} />
    </Box>
  );
}
