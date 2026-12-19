// Elementor section 394afbf (the home pages of the offices and Reno). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, CityLinks, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AreasServedData } from './types';

export default function AreasServed({ s, c }: SectionProps<AreasServedData>) {
  return (
    <Box id="394afbf" cls="elementor-hidden-tablet elementor-hidden-mobile e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="83d5a2a" c={c}>
        <Text id="08d2794" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="0d04c90" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="4b27cb8" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <CityLinks id="fbdf705" cls="elementor-grid-5 elementor-posts--thumbnail-none elementor-grid-tablet-2 elementor-grid-mobile-1" settings='{"classic_columns":"5","classic_row_gap":{"unit":"px","size":4,"sizes":[]},"classic_columns_tablet":"2","classic_columns_mobile":"1","classic_row_gap_widescreen":{"unit":"px","size":"","sizes":[]},"classic_row_gap_tablet":{"unit":"px","size":"","sizes":[]},"classic_row_gap_mobile":{"unit":"px","size":"","sizes":[]}}' wt="posts.classic" d={s.cities} c={c} />
    </Box>
  );
}
