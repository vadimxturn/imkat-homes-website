// Elementor section 269206a (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, HtmlBlock, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BuildersCityData } from './types';

export default function BuildersCity({ s, c }: SectionProps<BuildersCityData>) {
  return (
    <Box id="269206a" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="f5c3d32" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <Text id="03a20b4" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <HtmlBlock id="f755dd9" cls="elementor-hidden-mobile" d={s.html} c={c} />
        <Text id="668502c" d={s.text} c={c} />
        <IconList id="a2e8b91" cls="elementor-icon-list--layout-inline elementor-align-start elementor-list-item-link-full_width" d={s.list} c={c} />
        <IconList id="059a081" cls="elementor-icon-list--layout-inline elementor-align-start elementor-list-item-link-full_width" d={s.list2} c={c} />
        <Button id="787ab06" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
        <Box id="d178ec1" c={c}>
          <Image id="c493a03" eager={1} d={s.photo} c={c} />
          <IconList id="ace2c19" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list3} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
