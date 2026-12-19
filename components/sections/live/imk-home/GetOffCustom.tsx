// Elementor section 73647811 (the second home page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { GetOffCustomData } from './types';

export default function GetOffCustom({ s, c }: SectionProps<GetOffCustomData>) {
  return (
    <Box id="73647811" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="4129b473" settings='{"background_background":"classic"}' c={c} />
      <Box id="6d7caa3b" settings='{"background_background":"classic"}' c={c}>
        <Box id="50c0fb" c={c}>
          <Text id="679f1b4d" cls="elementor-widget__width-initial" d={s.eyebrow} c={c} />
          <Heading id="2efe51ac" cls="elementor-widget__width-initial" d={s.title} c={c} />
          <Text id="614f5d16" cls="elementor-widget__width-initial" d={s.text} c={c} />
          <Button id="3dca07a" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
        </Box>
        <Image id="527d035a" cls="elementor-absolute" settings='{"_position":"absolute"}' d={s.photo} c={c} />
      </Box>
    </Box>
  );
}
