// Elementor section 3d0404c (the home pages of the main site and Reno). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { GetOffCustomData } from './types';

export default function GetOffCustom({ s, c }: SectionProps<GetOffCustomData>) {
  return (
    <Box id="3d0404c" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" c={c}>
      <Box id="b7f3a70" settings='{"background_background":"classic"}' c={c} />
      <Box id="f0c3ecf" settings='{"background_background":"classic"}' c={c}>
        <Box id="19c9b6b" c={c}>
          <Text id="fc613e2" cls="elementor-widget__width-initial" d={s.eyebrow} c={c} />
          <Heading id="b52d0ca" cls="elementor-widget__width-initial" d={s.title} c={c} />
          <Text id="8e12518" cls="elementor-widget__width-initial" d={s.text} c={c} />
          <Button id="b1df9f1" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
        </Box>
        <Image id="5e16aec" cls="elementor-absolute img-aspectratio" settings='{"_position":"absolute"}' d={s.photo} c={c} />
      </Box>
    </Box>
  );
}
