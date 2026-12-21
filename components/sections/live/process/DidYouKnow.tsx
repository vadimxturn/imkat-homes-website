// Elementor section 5a52a37 (the ADU process page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { DidYouKnowData } from './types';

export default function DidYouKnow({ s, c }: SectionProps<DidYouKnowData>) {
  return (
    <Box id="5a52a37" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="586c48b" settings='{"background_background":"classic"}' c={c}>
        <Box id="2139af5" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Image id="0938b6d" d={s.photo} c={c} />
          <Heading id="137d5e6" d={s.title} c={c} />
          <Text id="032de51" d={s.text} c={c} />
        </Box>
      </Box>
      <Box id="7762962" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Image id="92f48b4" d={s.photo} c={c} />
        <Heading id="f3d1269" d={s.title} c={c} />
        <Text id="758a972" d={s.text2} c={c} />
      </Box>
    </Box>
  );
}
