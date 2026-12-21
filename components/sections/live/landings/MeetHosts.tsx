// Elementor section 5c1ab7a (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { MeetHostsData } from './types';

export default function MeetHosts({ s, c }: SectionProps<MeetHostsData>) {
  return (
    <Box id="5c1ab7a" cls="e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="d61cfaf" c={c}>
        <Text id="cac07c6" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="988d5d0" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="846f71a" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="3eb6b8d" c={c}>
        <Image id="7dfac2c" d={s.photo} c={c} />
        <Box id="9b6222b" c={c}>
          <Heading id="b36ff5f" d={s.title2} c={c} />
          <Text id="07a52a7" d={s.text2} c={c} />
          <Text id="485fdac" d={s.text3} c={c} />
        </Box>
      </Box>
      <Box id="e2bb28f" c={c}>
        <Heading id="5d57241" d={s.title3} c={c} />
        <IconList id="9c4d772" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
      </Box>
    </Box>
  );
}
