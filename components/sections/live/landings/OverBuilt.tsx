// Elementor section 5f97b625 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, ProjectGrid, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { OverBuiltData } from './types';

export default function OverBuilt({ s, c }: SectionProps<OverBuiltData>) {
  return (
    <Box id="5f97b625" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="33a84cce" c={c}>
        <Text id="7de6934" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="6a550f74" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
        <Text id="2c8bf927" cls="elementor-widget-mobile__width-initial" d={s.text} c={c} />
      </Box>
      <ProjectGrid id="837dd62" cls="elementor-widget__width-inherit" d={s.projects} c={c} />
    </Box>
  );
}
