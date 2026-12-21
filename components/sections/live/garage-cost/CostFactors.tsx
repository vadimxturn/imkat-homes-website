// Elementor section 7281673 (what a garage conversion costs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CostFactorsData } from './types';

export default function CostFactors({ s, c }: SectionProps<CostFactorsData>) {
  return (
    <Box id="7281673" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="1f6872b" c={c}>
        <Box id="5548d9c" c={c}>
          <Text id="8ee59fb" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="149f703" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="69c316c" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <IconList id="ef3a0e0" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Text id="14269b3" cls="elementor-widget__width-inherit" d={s.text2} c={c} />
        <Button id="de9e09f" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile" d={s.button} c={c} />
      </Box>
      <Box id="f069bd8" settings='{"background_background":"classic"}' c={c} />
    </Box>
  );
}
