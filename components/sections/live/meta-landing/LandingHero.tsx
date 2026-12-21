// Elementor section 77fd146 (the Meta ads landing page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, HtmlBlock, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LandingHeroData } from './types';

export default function LandingHero({ s, c }: SectionProps<LandingHeroData>) {
  return (
    <Box id="77fd146" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="a76cde9" c={c}>
        <Box id="5893b17" settings='{"background_background":"classic"}' c={c}>
          <IconList id="768aa34" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        </Box>
        <Heading id="1ab6da4" d={s.title} c={c} />
        <Text id="312d4b9" d={s.text} c={c} />
        <Button id="ce6a7bf" cls="elementor-mobile-align-center" d={s.button} c={c} />
        <Box id="c5d0135" c={c}>
          <IconList id="8f6599d" cls="elementor-icon-list--layout-inline elementor-list-item-link-full_width" d={s.list2} c={c} />
        </Box>
      </Box>
      <Box id="ab8794e" c={c}>
        <HtmlBlock id="a53b6e9" d={s.html} c={c} />
      </Box>
    </Box>
  );
}
