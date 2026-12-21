// Elementor section 460b3cb1 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, ProjectGrid, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { OverBuiltFamiliesData } from './types';

export default function OverBuiltFamilies({ s, c }: SectionProps<OverBuiltFamiliesData>) {
  return (
    <Box id="460b3cb1" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="4233d99e" c={c}>
        <Text id="ddbf25c" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="3aed2e92" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="124eccd6" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <ProjectGrid id="26667c54" cls="elementor-widget__width-inherit" d={s.projects} c={c} />
    </Box>
  );
}
