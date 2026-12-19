// Elementor section e03c70e (ADUs for investors). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="e03c70e" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="2f2bd79" settings='{"background_background":"classic"}' c={c}>
        <Box id="628e795" c={c}>
          <Text id="ff4de96" d={s.eyebrow} c={c} />
          <Heading id="c0835c9" d={s.title} c={c} />
          <Text id="43a6617" d={s.text} c={c} />
          <IconList id="12de40a" cls="elementor-hidden-mobile elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Button id="4d242e3" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
          <Box id="f3ac4a9" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
            <Image id="0878f4a" eager={1} d={s.photo} c={c} />
            <IconList id="7dad4ec" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="be7cfdc" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="d7a8f0b" c={c}>
          <Image id="e20d012" eager={1} d={s.photo} c={c} />
          <IconList id="a5160ac" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list3} c={c} />
        </Box>
        {s.list4 && <IconList id="d5080bd" cls="elementor-hidden-mobile elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list4} c={c} />}
        {s.list5 && <IconList id="ee80f03" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list5} c={c} />}
      </Box>
    </Box>
  );
}
