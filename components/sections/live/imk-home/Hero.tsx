// Elementor section a901ddc (the second home page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, HtmlBlock, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="a901ddc" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <HtmlBlock id="25905c3f" d={s.html} c={c} />
      <Box id="7d71c27e" settings='{"position":"absolute"}' c={c}>
        <Text id="5fdd7f78" d={s.eyebrow} c={c} />
        <Heading id="463e1165" cls="elementor-hidden-mobile" d={s.title} c={c} />
        <Heading id="5ed29fe4" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />
        <Text id="64a66bf8" d={s.text} c={c} />
        <Box id="62f13b6b" c={c}>
          <Button id="3c14df2a" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-auto" d={s.button} c={c} />
          <Button id="207fc741" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-auto" d={s.button2} c={c} />
        </Box>
        <Box id="4d3e1a00" c={c}>
          <Image id="4677ba37" eager={1} d={s.photo} c={c} />
          <IconList id="1af654d5" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
