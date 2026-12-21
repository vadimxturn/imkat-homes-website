// Elementor section 643d0f71 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Icon, OffCanvas, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { TowardBuildGiveawayData } from './types';

export default function TowardBuildGiveaway({ s, c }: SectionProps<TowardBuildGiveawayData>) {
  return (
    <Box id="643d0f71" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <OffCanvas id="42b96097" cls="elementor-widget elementor-widget-off-canvas" settings='{"entrance_animation":"fadeInUp","exit_animation":"fadeInUp"}' d={s.panel} c={c}>
        <Box id="75eabb9e" c={c}>
          <Icon id="492542e4" cls="elementor-view-default" d={s.icon} c={c} />
          <Text id="7f8a25b0" cls="elementor-widget__width-initial" d={s.eyebrow} c={c} />
        </Box>
      </OffCanvas>
    </Box>
  );
}
