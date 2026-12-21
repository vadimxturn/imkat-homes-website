// Elementor section 2423b43 (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, CityRegion, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CitiesServeBayData } from './types';

export default function CitiesServeBay({ s, c }: SectionProps<CitiesServeBayData>) {
  return (
    <Box id="2423b43" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="d8f6ee7" c={c}>
        <Text id="9798094" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="8328e1e" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="450aa6f" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="d48580f" c={c}>
        <CityRegion id="43180a4" d={s.cities} c={c} />
        <Text id="e616f67" cls="elementor-widget__width-inherit" d={s.text2} c={c} />
      </Box>
    </Box>
  );
}
