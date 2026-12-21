// Elementor section a33c97a (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { EventInformationData } from './types';

export default function EventInformation({ s, c }: SectionProps<EventInformationData>) {
  return (
    <Box id="a33c97a" cls="e-con-full elementor-hidden-mobile e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="40270c2" settings='{"background_background":"classic"}' c={c}>
        <Heading id="374bba1" d={s.title} c={c} />
        <IconList id="e2965b5" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Button id="40d2b3a" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
