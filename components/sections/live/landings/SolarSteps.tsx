// Elementor section 3943c63d (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SolarStepsData } from './types';

export default function SolarSteps({ s, c }: SectionProps<SolarStepsData>) {
  return (
    <Box id="3943c63d" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="711145c1" c={c}>
        <Heading id="c8ebc84" cls="elementor-widget__width-initial" d={s.title} c={c} />
        <IconList id="18ed4b4b" cls="elementor-mobile-align-start elementor-widget-mobile__width-initial elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Text id="aab9855" d={s.text} c={c} />
      </Box>
      <Box id="71d57af8" c={c}>
        <Image id="9a9bfbf" eager={1} d={s.photo} c={c} />
      </Box>
    </Box>
  );
}
