// Elementor section 517eb2d (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Models, ProjectGrid, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { DesignedFitSpaceData } from './types';

export default function DesignedFitSpace({ s, c }: SectionProps<DesignedFitSpaceData>) {
  return (
    <Box id="517eb2d" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' anchor="adu-models" c={c}>
      <Box id="e6fd726" c={c}>
        <Text id="6bc00bb" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="565af3b" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="b68b111" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        {s.projects && <ProjectGrid id="3c48906" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile" d={s.projects} c={c} />}
      </Box>
      {s.projects && (
        <Box id="ff359c0" cls="e-flex e-con-boxed e-con e-child" c={c}>
          <ProjectGrid id="327e25b" d={s.projects} c={c} />
        </Box>
      )}
      {s.models && <Models id="a61ef28" d={s.models} c={c} />}
    </Box>
  );
}
