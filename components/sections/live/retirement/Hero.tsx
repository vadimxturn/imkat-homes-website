// Elementor section ef17a01 (ADUs for retirement). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="ef17a01" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="bfeb76b" c={c}>
        <Text id="98452d7" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="f42cafa" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="94702ff" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        <IconList id="de19aca" cls="elementor-icon-list--layout-inline elementor-tablet-align-center elementor-mobile-align-center elementor-widget-mobile__width-inherit elementor-list-item-link-full_width" d={s.list} c={c} />
        <IconList id="85728e4" cls="elementor-icon-list--layout-inline elementor-tablet-align-center elementor-mobile-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />
        <Image id="3dcc615" d={s.photo} c={c} />
      </Box>
      <Box id="4f23691" settings='{"background_background":"video","background_video_link":"https:\/\/youtu.be\/caTtTXsN0tY?si=47svD_QCqrVI187K","background_play_once":"yes","background_play_on_mobile":"yes"}' video="embed" c={c} />
    </Box>
  );
}
