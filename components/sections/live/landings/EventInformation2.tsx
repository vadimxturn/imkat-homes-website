// Elementor section b4f70b4 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { EventInformation2Data } from './types';

export default function EventInformation2({ s, c }: SectionProps<EventInformation2Data>) {
  return (
    <Box id="b4f70b4" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="b78cbcd" settings='{"background_background":"classic"}' c={c} />
      <Box id="8156120" c={c}>
        <Heading id="593d5a9" d={s.title} c={c} />
        <IconList id="719caff" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Button id="44f7fa3" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
