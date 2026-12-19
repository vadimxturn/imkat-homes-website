// Elementor section a110cf2 (the events overview). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Note, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FindEventNearData } from './types';

export default function FindEventNear({ s, c }: SectionProps<FindEventNearData>) {
  return (
    <Box id="a110cf2" cls="e-con-full e-flex e-con e-parent" anchor="events" c={c}>
      <Box id="06e6d8f" c={c}>
        <Text id="08ca655" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="6cf666c" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="9cd167f" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Note id="2e37b6a" cls="elementor-widget__width-inherit" d={s.note} c={c} />
    </Box>
  );
}
