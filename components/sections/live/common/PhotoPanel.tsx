// Elementor section 4bbb71f (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PhotoPanelData } from './types';

export default function PhotoPanel({ s, c }: SectionProps<PhotoPanelData>) {
  return (
    <Box id="4bbb71f" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="32c4fde" settings='{"background_background":"classic"}' c={c} />
      <Box id="e0ecbdb" c={c}>
        <Text id="da963ce" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="545952d" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="71c1fbf" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        <IconList id="35fce42" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        {s.button && <Button id="f6c11f6" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />}
      </Box>
    </Box>
  );
}
