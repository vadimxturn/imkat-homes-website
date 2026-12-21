// Elementor section 511dae8 (the ADU process page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeartData } from './types';

export default function Heart({ s, c }: SectionProps<HeartData>) {
  return (
    <Box id="511dae8" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="636c674" settings='{"background_background":"classic"}' c={c}>
        <Box id="5ddd60d" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Image id="aa76a83" d={s.photo} c={c} />
          <Heading id="08e0355" d={s.title} c={c} />
          <Text id="fac300b" d={s.text} c={c} />
        </Box>
      </Box>
      <Box id="3ee5ab9" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Image id="ba641af" d={s.photo} c={c} />
        <Heading id="8f39461" d={s.title} c={c} />
        <Text id="dee091d" d={s.text} c={c} />
      </Box>
    </Box>
  );
}
