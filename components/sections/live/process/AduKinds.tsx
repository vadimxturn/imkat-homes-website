// Elementor section 73cbb0f (the ADU process page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AduKindsData } from './types';

export default function AduKinds({ s, c }: SectionProps<AduKindsData>) {
  return (
    <Box id="73cbb0f" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="4fbca75" settings='{"background_background":"classic"}' c={c}>
        <Box id="ec8e4ba" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Image id="0c19bd5" d={s.photo} c={c} />
          <Heading id="950f9ee" d={s.title} c={c} />
          <Text id="b159425" d={s.text} c={c} />
        </Box>
      </Box>
      <Box id="4712fcc" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Image id="35fced8" d={s.photo} c={c} />
        <Heading id="e958a13" d={s.title} c={c} />
        <Text id="3faf21c" d={s.text2} c={c} />
      </Box>
    </Box>
  );
}
