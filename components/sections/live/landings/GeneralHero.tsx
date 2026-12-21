// Elementor section 76b6ce2 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { GeneralHeroData } from './types';

export default function GeneralHero({ s, c }: SectionProps<GeneralHeroData>) {
  return (
    <Box id="76b6ce2" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic","animation_mobile":"none"}' c={c}>
      <Text id="477a372" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
      <Heading id="2dc2274" d={s.title} c={c} />
      <Image id="4e7430b" eager={1} d={s.photo} c={c} />
      <Text id="d57e1dd" d={s.text} c={c} />
      <IconList id="d40fc0a" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
      <Button id="3f83724" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-auto" d={s.button} c={c} />
      <Box id="ecb9e43" c={c}>
        <Image id="282bd33" eager={1} d={s.photo2} c={c} />
        <IconList id="8405d01" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />
      </Box>
    </Box>
  );
}
