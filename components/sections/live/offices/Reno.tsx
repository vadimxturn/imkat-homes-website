// Elementor section c2f10d4 (the offices page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, GoogleMap, Heading, IconBox, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { RenoData } from './types';

export default function Reno({ s, c }: SectionProps<RenoData>) {
  return (
    <Box id="c2f10d4" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="d475572" c={c}>
        <Text id="b206e70" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="2a1eea8" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="f527f26" d={s.text} c={c} />
        <IconBox id="8c75eff" cls="elementor-position-inline-start elementor-view-default elementor-mobile-position-block-start" d={s.card} c={c} />
        <IconBox id="4097f64" cls="elementor-position-inline-start elementor-view-default elementor-mobile-position-block-start" d={s.card2} c={c} />
      </Box>
      <Box id="b616264" c={c}>
        <GoogleMap id="689c42f" d={s.map} c={c} />
        <Box id="be182ed" settings='{"background_background":"classic","position":"absolute"}' c={c}>
          <Box id="dc6eb9b" settings='{"background_background":"classic"}' c={c}>
            <Text id="af945f2" d={s.text2} c={c} />
          </Box>
          <Box id="2b41464" c={c}>
            <IconBox id="1420bb3" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default" d={s.card3} c={c} />
            <Button id="0fb2264" cls="elementor-align-justify elementor-widget__width-initial elementor-mobile-align-justify" d={s.button} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
