// Elementor section bbe7199 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { WhosBehindGiveawayData } from './types';

export default function WhosBehindGiveaway({ s, c }: SectionProps<WhosBehindGiveawayData>) {
  return (
    <Box id="bbe7199" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="246ea507" c={c}>
        <Heading id="3db9da05" cls="elementor-hidden-tablet" d={s.title} c={c} />
        <Heading id="10d19146" cls="elementor-hidden-desktop elementor-hidden-mobile" d={s.title2} c={c} />
        <Text id="126ef547" cls="elementor-widget__width-initial" d={s.text} c={c} />
        <IconList id="52fa2835" cls="elementor-mobile-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Image id="7ff14eb8" d={s.photo} c={c} />
      </Box>
      <Box id="1260972a" c={c}>
        <Image id="551f56f4" d={s.photo2} c={c} />
      </Box>
    </Box>
  );
}
