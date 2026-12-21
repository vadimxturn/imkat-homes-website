// Elementor section cd6bcc8 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Countdown } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SeminarCountdownData } from './types';

export default function SeminarCountdown({ s, c }: SectionProps<SeminarCountdownData>) {
  return (
    <Box id="cd6bcc8" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" settings='{"background_background":"classic","sticky":"bottom","sticky_on":["widescreen","desktop"],"sticky_offset":0,"sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
      <Countdown id="7826237" cls="elementor-countdown--label-block" d={s.countdown} c={c} />
      <Button id="7a7055a" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
    </Box>
  );
}
