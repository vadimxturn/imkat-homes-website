// Elementor section 50d9cd7 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, HtmlBlock, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BuildersCity2Data } from './types';

export default function BuildersCity2({ s, c }: SectionProps<BuildersCity2Data>) {
  return (
    <Box id="50d9cd7" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
      <Text id="5ec07ef" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
      <HtmlBlock id="25667c5" d={s.html} c={c} />
      <Text id="88f17fe" d={s.text} c={c} />
      <IconList id="eae7e48" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
      <Button id="ae2759a" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
      <Box id="a4d792c" c={c}>
        <Image id="a702181" eager={1} d={s.photo} c={c} />
        <IconList id="91a022e" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />
      </Box>
    </Box>
  );
}
