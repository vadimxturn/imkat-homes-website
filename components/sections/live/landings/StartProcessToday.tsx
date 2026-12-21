// Elementor section 1f0cd063 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { StartProcessTodayData } from './types';

export default function StartProcessToday({ s, c }: SectionProps<StartProcessTodayData>) {
  return (
    <Box id="1f0cd063" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="26b2f25f" settings='{"background_background":"classic"}' c={c}>
        <Box id="64ca952d" c={c}>
          <Heading id="4c9c3678" d={s.title} c={c} />
          <Text id="594e64d8" d={s.text} c={c} />
          <IconList id="67b1b2a9" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Button id="69dd87e7" d={s.button} c={c} />
        </Box>
        <Image id="61cccf00" cls="elementor-absolute" settings='{"_position":"absolute"}' d={s.photo} c={c} />
      </Box>
    </Box>
  );
}
