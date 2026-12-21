// Elementor section 13c34ee6 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, LandingReviews, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { TrustedFamiliesAcrossData } from './types';

export default function TrustedFamiliesAcross({ s, c }: SectionProps<TrustedFamiliesAcrossData>) {
  return (
    <Box id="13c34ee6" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Heading id="43416604" d={s.title} c={c} />
      <Text id="73a553bb" d={s.text} c={c} />
      <LandingReviews id="603bcb4" cls="elementor-widget__width-initial" d={s.reviews} c={c} />
    </Box>
  );
}
