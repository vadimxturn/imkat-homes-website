// Elementor section 4d4fe04 (the offices page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, GoogleMap, Heading, IconBox, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BayAreaData } from './types';

export default function BayArea({ s, c }: SectionProps<BayAreaData>) {
  return (
    <Box id="4d4fe04" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="9de2956" c={c}>
        <GoogleMap id="f341f33" d={s.map} c={c} />
        <Box id="3a9ab2a" settings='{"background_background":"classic","position":"absolute"}' c={c}>
          <Box id="b3f052f" settings='{"background_background":"classic"}' c={c}>
            <Text id="79610be" d={s.eyebrow} c={c} />
          </Box>
          <Box id="5021153" c={c}>
            <IconBox id="4cd9f6c" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default" d={s.card} c={c} />
            <Button id="7476a2d" cls="elementor-align-justify elementor-widget__width-initial elementor-mobile-align-justify" d={s.button} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="9c5f969" c={c}>
        <Text id="d976c61" cls="elementor-widget__width-auto" d={s.text} c={c} />
        <Heading id="38d6b8f" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="88f106d" d={s.text2} c={c} />
        <IconBox id="dae202d" cls="elementor-position-inline-start elementor-view-default elementor-mobile-position-block-start" d={s.card2} c={c} />
        <IconBox id="f6ed0f4" cls="elementor-position-inline-start elementor-view-default elementor-mobile-position-block-start" d={s.card3} c={c} />
      </Box>
    </Box>
  );
}
