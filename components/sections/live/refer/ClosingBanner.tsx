// Elementor section 59803c0 (refer a client). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ClosingBannerData } from './types';

export default function ClosingBanner({ s, c }: SectionProps<ClosingBannerData>) {
  return (
    <Box id="59803c0" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="cf5e0d6" settings='{"background_background":"classic"}' c={c}>
        <Box id="b811225" c={c}>
          <Text id="c5a60b6" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="af24e5a" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="7b17802" cls="elementor-widget__width-inherit" d={s.text} c={c} />
          <IconList id="c031362" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Box id="4a80645" c={c}>
            <Button id="4cf084d" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
          </Box>
        </Box>
        <Image id="9092292" cls="elementor-absolute" settings='{"_position":"absolute"}' eager={1} d={s.photo} c={c} />
      </Box>
    </Box>
  );
}
