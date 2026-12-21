// Elementor section ae0762e (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Spacer } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SeminarSpacerData } from './types';

export default function SeminarSpacer({ s, c }: SectionProps<SeminarSpacerData>) {
  return (
    <Box id="ae0762e" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con-boxed e-con e-parent" c={c}>
      <Spacer id="36398c5" d={s.spacer} c={c} />
    </Box>
  );
}
