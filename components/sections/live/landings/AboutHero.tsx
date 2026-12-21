// Elementor section 9f66181 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AboutHeroData } from './types';

export default function AboutHero({ s, c }: SectionProps<AboutHeroData>) {
  return (
    <Box id="9f66181" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="b344da9" c={c}>
        <Box id="966e6d2" settings='{"background_background":"classic"}' c={c} />
      </Box>
      <Box id="1804509" c={c}>
        <Heading id="02f0c4f" d={s.title} c={c} />
        <IconList id="cd68b97" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Text id="dbf1442" cls="elementor-widget__width-auto" d={s.text} c={c} />
      </Box>
    </Box>
  );
}
