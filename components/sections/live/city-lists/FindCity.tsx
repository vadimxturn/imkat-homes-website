// Elementor section 58f2df64 (the city lists of the offices). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, CityDirectory, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FindCityData } from './types';

export default function FindCity({ s, c }: SectionProps<FindCityData>) {
  return (
    <Box id="58f2df64" cls="adu-city-section adu-cities-find e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="554d7521" cls="adu-cities-find__head e-flex e-con-boxed e-con e-child" c={c}>
        <Text id="5f4b514c" cls="adu-city-badge elementor-widget__width-auto elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile" d={s.eyebrow} c={c} />
        <Heading id="7606d365" cls="adu-cities-find__title adu-title" d={s.title} c={c} />
        <Text id="443c9d16" cls="adu-cities-find__sub" d={s.text} c={c} />
      </Box>
      <CityDirectory id="3e63b4bc" eager={2} d={s.cities} c={c} />
    </Box>
  );
}
