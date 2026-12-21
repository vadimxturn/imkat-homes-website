// Elementor section b063d95 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SimpleHeroData } from './types';

export default function SimpleHero({ s, c }: SectionProps<SimpleHeroData>) {
  return (
    <Box id="b063d95" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="c646bfe" settings='{"background_background":"classic"}' c={c}>
        <Box id="be88b59" c={c}>
          <Text id="97cce7d" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="d30a91f" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="a1271fc" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="f935eb4" c={c}>
          <Button id="898911a" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
          {s.button2 && <Button id="f4cd270" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />}
        </Box>
      </Box>
    </Box>
  );
}
