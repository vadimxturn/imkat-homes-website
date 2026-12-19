// Elementor section 9957e2b (the events list). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Note } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AllEventsData } from './types';

export default function AllEvents({ s, c }: SectionProps<AllEventsData>) {
  return (
    <Box id="9957e2b" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="879b5e3" c={c}>
        <Heading id="998675e" cls="elementor-widget__width-inherit" d={s.title} c={c} />
      </Box>
      <Note id="7d59800" cls="elementor-widget__width-inherit" d={s.note} c={c} />
    </Box>
  );
}
