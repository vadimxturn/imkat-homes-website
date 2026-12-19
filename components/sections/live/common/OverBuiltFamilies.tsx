// Elementor section 586a366 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, ProjectGrid, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { OverBuiltFamiliesData } from './types';

export default function OverBuiltFamilies({ s, c }: SectionProps<OverBuiltFamiliesData>) {
  return (
    <Box id="586a366" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="7ae7bd8" c={c}>
        <Text id="fa976fb" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="a308404" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="5c41680" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <ProjectGrid id="de2fb9a" cls="elementor-widget__width-inherit" d={s.projects} c={c} />
    </Box>
  );
}
