// Elementor section c5e7f42 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Icon, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { DifferencesData } from './types';

export default function Differences({ s, c }: SectionProps<DifferencesData>) {
  return (
    <Box id="c5e7f42" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="da91fa6" c={c}>
        <Box id="3b81504" c={c}>
          <Text id="d3f95c6" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="071f0dd" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="49db5b3" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <IconList id="2c9e2ac" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Button id="5a59287" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
      <Box id="daa15f5" settings='{"background_background":"classic"}' c={c}>
        <Box id="94b50a2" c={c}>
          <Text id="c2ac1f1" d={s.text2} c={c} />
          <Icon id="1bc2ae9" cls="elementor-view-default" d={s.icon} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
