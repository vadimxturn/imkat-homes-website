// Elementor section 628093e (what a garage conversion costs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { TwoWaysData } from './types';

export default function TwoWays({ s, c }: SectionProps<TwoWaysData>) {
  return (
    <Box id="628093e" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="67ba81c" settings='{"background_background":"classic"}' c={c}>
        <Box id="fe1cead" c={c}>
          <Text id="b6678e1" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="dba1c5f" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        </Box>
        <Image id="49fe9b6" eager={1} d={s.photo} c={c} />
        <Box id="6c512ed" cls="e-grid e-con-full e-con e-child" c={c}>
          <Box id="da01e47" c={c}>
            <IconBox id="f9419db" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card} c={c} />
          </Box>
          <Box id="d7be762" c={c}>
            <IconBox id="40e4914" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card2} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
