// Elementor section be62d74 (ADUs for retirement). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ClosingBannerData } from './types';

export default function ClosingBanner({ s, c }: SectionProps<ClosingBannerData>) {
  return (
    <Box id="be62d74" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="a4ccbc2" settings='{"background_background":"classic"}' c={c}>
        <Box id="5025069" c={c}>
          <Text id="285793b" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="daf96f4" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
          <Heading id="fe1ed93" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />
          <Text id="e61eda2" cls="elementor-widget__width-inherit" d={s.text} c={c} />
          <IconList id="3ea4200" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Button id="4ce9592" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
        </Box>
        <Image id="4ec1093" cls="elementor-absolute" settings='{"_position":"absolute"}' d={s.photo} c={c} />
      </Box>
    </Box>
  );
}
