// Elementor section fd6a279 (what a garage conversion costs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { WorthItData } from './types';

export default function WorthIt({ s, c }: SectionProps<WorthItData>) {
  return (
    <Box id="fd6a279" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="43efe66" settings='{"background_background":"classic"}' c={c} />
      <Box id="f4bd0c9" c={c}>
        <Box id="3107009" c={c}>
          <Text id="73700fa" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="10cff66" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="e5f1ede" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Button id="cec5417" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
