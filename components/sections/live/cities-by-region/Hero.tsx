// Elementor section b3a746d (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="b3a746d" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="db42103" settings='{"background_background":"classic"}' c={c}>
        <Box id="a772c70" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
          <Text id="cb80940" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="dfe90e9" d={s.title} c={c} />
          <Text id="de0526d" d={s.text} c={c} />
        </Box>
        <Box id="55565d6" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
          <Button id="83350de" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
          <Button id="c9f23cb" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />
        </Box>
      </Box>
      <Box id="0085798" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="b877c8f" c={c}>
          <Text id="7cac977" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="777cf66" cls="elementor-hidden-widescreen elementor-hidden-desktop" d={s.title2} c={c} />
          <Text id="481fbf8" d={s.text} c={c} />
        </Box>
        <Box id="dcd25a0" c={c}>
          <Button id="83fcafd" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
          <Button id="1ab0792" cls="elementor-align-left elementor-mobile-align-justify" d={s.button3} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
