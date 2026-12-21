// Elementor section a2e239e (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, HtmlBlock, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BuildersSanJoseData } from './types';

export default function BuildersSanJose({ s, c }: SectionProps<BuildersSanJoseData>) {
  return (
    <Box id="a2e239e" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic","animation_mobile":"none"}' c={c}>
      <Text id="2be10fa" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
      <HtmlBlock id="c7e75e9" d={s.html} c={c} />
      <Text id="ca11984" d={s.text} c={c} />
      <IconList id="0bcde60" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
      <Button id="cc2b101" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
      <Box id="99624df" c={c}>
        <Image id="9133d9f" eager={1} d={s.photo} c={c} />
        <IconList id="badd8d8" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />
      </Box>
    </Box>
  );
}
