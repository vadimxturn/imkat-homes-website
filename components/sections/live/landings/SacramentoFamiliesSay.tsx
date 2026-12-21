// Elementor section c9acd08 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, LandingReviews, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SacramentoFamiliesSayData } from './types';

export default function SacramentoFamiliesSay({ s, c }: SectionProps<SacramentoFamiliesSayData>) {
  return (
    <Box id="c9acd08" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="74c6f765" c={c}>
        <Text id="dfdf977" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="4c1aaad9" cls="elementor-widget__width-initial elementor-widget-mobile__width-initial" d={s.title} c={c} />
        <Text id="3984c2b3" d={s.text} c={c} />
      </Box>
      <LandingReviews id="d20ee3b" cls="elementor-widget__width-initial" d={s.reviews} c={c} />
    </Box>
  );
}
