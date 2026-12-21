// Elementor section 8376b43 (the Meta ads landing page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AboutImkatData } from './types';

export default function AboutImkat({ s, c }: SectionProps<AboutImkatData>) {
  return (
    <Box id="8376b43" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="bb2d65c" c={c}>
        <Heading id="a5d6c4b" d={s.title} c={c} />
        <Text id="79f25c1" cls="elementor-widget__width-auto" d={s.text} c={c} />
      </Box>
      <Box id="9bb95f9" settings='{"background_background":"classic"}' c={c} />
    </Box>
  );
}
