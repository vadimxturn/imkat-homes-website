// Elementor section dc2dd93 (the home pages of the offices and Reno). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, HtmlBlock, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="dc2dd93" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <HtmlBlock id="bc0a82f" eager={1} d={s.html} c={c} />
      <Box id="b74341a" settings='{"position":"absolute"}' c={c}>
        <Text id="e0ef05d" cls="animated-fast elementor-invisible" settings='{"_animation":"fadeInUp","_animation_delay":0}' d={s.eyebrow} c={c} />
        <Heading id="9baa439" cls="elementor-hidden-mobile animated-fast elementor-invisible" settings='{"_animation":"fadeInUp","_animation_delay":50}' d={s.title} c={c} />
        <Heading id="461bee7" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet animated-fast elementor-invisible" settings='{"_animation":"fadeInUp","_animation_mobile":"fadeInUp","_animation_delay":50}' copy d={s.title} c={c} />
        <Text id="0a258da" cls="animated-fast elementor-invisible" settings='{"_animation":"fadeInUp","_animation_delay":100}' d={s.text} c={c} />
        <Box id="efbf5d4" c={c}>
          <Button id="e9cf581" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-auto animated-fast elementor-invisible" settings='{"_animation":"fadeInUp","_animation_delay":150}' d={s.button} c={c} />
          <Button id="56b058a" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-auto animated-fast elementor-invisible" settings='{"_animation":"fadeInUp","_animation_delay":200}' d={s.button2} c={c} />
        </Box>
        <Box id="2409dd5" cls="e-con-full elementor-hidden-mobile animated-fast e-flex elementor-invisible e-con e-child" settings='{"animation":"fadeInUp","animation_delay":250}' c={c}>
          <Image id="9f15d18" settings='{"_animation":"none"}' eager={1} d={s.photo} c={c} />
          <IconList id="5adedec" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
