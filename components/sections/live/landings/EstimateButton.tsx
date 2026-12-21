// Elementor section fd63f4c (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { EstimateButtonData } from './types';

export default function EstimateButton({ s, c }: SectionProps<EstimateButtonData>) {
  return (
    <Box id="fd63f4c" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" settings='{"background_background":"classic","sticky":"bottom","sticky_parent":"yes","sticky_on":["widescreen","desktop","tablet","mobile"],"sticky_offset":0,"sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
      <Button id="53044c5" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
    </Box>
  );
}
