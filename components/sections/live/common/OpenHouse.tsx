// Elementor section 550ce69 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { OpenHouseData } from './types';

export default function OpenHouse({ s, c }: SectionProps<OpenHouseData>) {
  return (
    <Box id="550ce69" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="12a5909" settings='{"background_background":"classic"}' c={c} />
      <Box id="2c0c6ed" settings='{"background_background":"classic"}' c={c}>
        <Box id="d9d1dbc" c={c}>
          <Text id="6420c52" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="620a6bb" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="e6f825c" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        {s.list && <IconList id="eb6364d" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />}
        <Button id="d3d0f1b" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
