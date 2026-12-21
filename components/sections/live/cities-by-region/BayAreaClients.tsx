// Elementor section ec8174a (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Reviews, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BayAreaClientsData } from './types';

export default function BayAreaClients({ s, c }: SectionProps<BayAreaClientsData>) {
  return (
    <Box id="ec8174a" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="601c2c7" c={c}>
        <Text id="21b36e3" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="c17c149" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="813089c" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Reviews id="75d6bdf" cls="elementor-widget__width-initial" d={s.reviews} c={c} />
    </Box>
  );
}
