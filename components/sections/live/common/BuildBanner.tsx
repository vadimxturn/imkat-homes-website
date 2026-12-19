// Elementor section ac808d6 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BuildBannerData } from './types';

export default function BuildBanner({ s, c }: SectionProps<BuildBannerData>) {
  return (
    <Box id="ac808d6" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="3289684" settings='{"background_background":"classic"}' c={c}>
        <Box id="f7a6ccd" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Image id="b34f8ee" d={s.photo} c={c} />
          <Heading id="75b2a66" d={s.title} c={c} />
          <Text id="8870ea9" d={s.text} c={c} />
          {s.list && <IconList id="658d873" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />}
          <Button id="48d5ed4" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
        </Box>
      </Box>
      <Box id="852ab35" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Image id="dc9a262" d={s.photo} c={c} />
        <Heading id="e6ce0b7" d={s.title2} c={c} />
        <Text id="5b6a0ec" d={s.text2} c={c} />
        {s.list2 && <IconList id="d45848d" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list2} c={c} />}
        <Button id="fda14ae" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
