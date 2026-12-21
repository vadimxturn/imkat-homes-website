// Elementor section 8f0db1a (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, HtmlBlock, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SacramentoBuilderData } from './types';

export default function SacramentoBuilder({ s, c }: SectionProps<SacramentoBuilderData>) {
  return (
    <Box id="8f0db1a" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" settings='{"background_background":"classic","animation_mobile":"none"}' c={c}>
      <Box id="10fb395" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <Text id="8541003" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <HtmlBlock id="3658e74" cls="elementor-hidden-mobile" d={s.html} c={c} />
        <Text id="36cb0d0" d={s.text} c={c} />
        <IconList id="403f2e8" cls="elementor-icon-list--layout-inline elementor-align-start elementor-list-item-link-full_width" d={s.list} c={c} />
        <IconList id="49e8f27" cls="elementor-icon-list--layout-inline elementor-align-start elementor-list-item-link-full_width" d={s.list2} c={c} />
        <Button id="f85f69e" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
        <Text id="35a36b0" d={s.text2} c={c} />
        <Box id="ff43ec7" c={c}>
          <Image id="5db212f" eager={1} d={s.photo} c={c} />
          <IconList id="75326c2" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list3} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
