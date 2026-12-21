// Elementor section 57ac4ae (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { EstimateButton2Data } from './types';

export default function EstimateButton2({ s, c }: SectionProps<EstimateButton2Data>) {
  return (
    <Box id="57ac4ae" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-parent" settings='{"background_background":"classic","sticky":"bottom","sticky_parent":"yes","sticky_on":["widescreen","desktop","tablet","mobile"],"sticky_offset":0,"sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
      <Button id="4c5fb3d" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
    </Box>
  );
}
