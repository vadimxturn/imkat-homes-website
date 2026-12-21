// Elementor section 74fdee3 (careers). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { JoinUsData } from './types';

export default function JoinUs({ s, c }: SectionProps<JoinUsData>) {
  return (
    <Box id="74fdee3" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="527cc7d" settings='{"background_background":"classic"}' c={c}>
        <Box id="719634a" c={c}>
          <Text id="64cf9c0" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="9e59186" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="174162a" cls="elementor-widget__width-inherit" d={s.text} c={c} />
          <IconList id="f3a462f" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Button id="a4098a8" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
          <Text id="453ab42" d={s.text2} c={c} />
        </Box>
        <Image id="f11fee3" cls="elementor-absolute" settings='{"_position":"absolute"}' eager={1} d={s.photo} c={c} />
      </Box>
    </Box>
  );
}
