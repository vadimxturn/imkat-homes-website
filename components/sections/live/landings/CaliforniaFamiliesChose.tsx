// Elementor section 5f8d314 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, LandingReviews, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CaliforniaFamiliesChoseData } from './types';

export default function CaliforniaFamiliesChose({ s, c }: SectionProps<CaliforniaFamiliesChoseData>) {
  return (
    <Box id="5f8d314" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' c={c}>
      <Box id="306d85d" c={c}>
        <Text id="891bb1c" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="ab19e02" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="1a9ff67" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <LandingReviews id="1dc7e11" cls="elementor-widget__width-initial" d={s.reviews} c={c} />
    </Box>
  );
}
