// Elementor section 996006b (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, ProjectGrid, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LatestProjectsData } from './types';

export default function LatestProjects({ s, c }: SectionProps<LatestProjectsData>) {
  return (
    <Box id="996006b" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="4ac1aa0" c={c}>
        <Text id="6d1b037" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="2238ae0" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="8f89cb2" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      {s.projects && <ProjectGrid id="0141115" cls="elementor-widget__width-inherit" eager={4} d={s.projects} c={c} />}
    </Box>
  );
}
