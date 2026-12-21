// Elementor section 3518f4a (careers). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Note, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { OpeningsData } from './types';

export default function Openings({ s, c }: SectionProps<OpeningsData>) {
  return (
    <Box id="3518f4a" cls="e-con-full e-flex e-con e-parent" anchor="open-positions" c={c}>
      <Box id="1250e26" c={c}>
        <Text id="dcb18ff" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="1dce0cc" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="6a9fb81" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="1b0378c" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Note id="b47e603" d={s.note} c={c} />
      </Box>
    </Box>
  );
}
