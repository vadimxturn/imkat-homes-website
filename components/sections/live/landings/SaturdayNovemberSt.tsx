// Elementor section 847cfcb (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Countdown, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SaturdayNovemberStData } from './types';

export default function SaturdayNovemberSt({ s, c }: SectionProps<SaturdayNovemberStData>) {
  return (
    <Box id="847cfcb" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop hide-on-hero e-flex e-con e-parent" settings='{"background_background":"classic","position":"fixed"}' c={c}>
      <Countdown id="be64276" cls="elementor-countdown--label-block" d={s.countdown} c={c} />
      <Button id="11cb505" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial elementor-widget-mobile__width-inherit" d={s.button} c={c} />
      <Text id="3cd07a2" d={s.eyebrow} c={c} />
    </Box>
  );
}
