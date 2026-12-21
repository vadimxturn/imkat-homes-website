// Elementor section 645fd075 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CenteredHeroData } from './types';

export default function CenteredHero({ s, c }: SectionProps<CenteredHeroData>) {
  return (
    <Box id="645fd075" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="1795f01b" settings='{"background_background":"classic"}' c={c}>
        <Box id="71fd9b5d" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
          <Text id="30ed0ea3" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="68c27822" d={s.title} c={c} />
          <Text id="104ac44" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile" d={s.text} c={c} />
          {s.text2 !== undefined && <Text id="73c0d5f3" cls="elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile" d={s.text2} c={c} />}
          <IconList id="68ef8a01" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />
          <Button id="712f4dbc" cls="elementor-align-center elementor-mobile-align-justify elementor-widget__width-auto" d={s.button} c={c} />
          <Box id="3be8c51a" c={c}>
            <Image id="289c25c7" eager={1} d={s.photo} c={c} />
            <IconList id="676f973c" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="4415c9ea" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="3bde9319" c={c}>
          <Text id="7b90d887" cls="elementor-widget__width-auto" d={s.text3} c={c} />
          <Heading id="6928a8cb" d={s.title2} c={c} />
          <Text id="6c873ec" d={s.text4} c={c} />
          <IconList id="2331a1c6" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list3} c={c} />
        </Box>
        <Box id="4702979d" c={c}>
          <Button id="5700ce52" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
        </Box>
        <Box id="99a1909" c={c}>
          <Image id="5be6849a" eager={1} d={s.photo2} c={c} />
          <IconList id="50ef5589" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list4} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
