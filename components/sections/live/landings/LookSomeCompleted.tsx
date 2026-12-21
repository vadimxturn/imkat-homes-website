// Elementor section f32be3d (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, ProjectGrid, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LookSomeCompletedData } from './types';

export default function LookSomeCompleted({ s, c }: SectionProps<LookSomeCompletedData>) {
  return (
    <Box id="f32be3d" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' c={c}>
      <Box id="abc6a79" c={c}>
        <Text id="7c702f8" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="4ca33cf" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="c92fa7f" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      {s.projects && <ProjectGrid id="bd02f1c" d={s.projects} c={c} />}
      {s.projects2 && <ProjectGrid id="65c5ca3" d={s.projects2} c={c} />}
      {s.projects3 && <ProjectGrid id="9ebe1fb" d={s.projects3} c={c} />}
    </Box>
  );
}
