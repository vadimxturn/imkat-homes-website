// Elementor section 5efc5b7 (the home pages of the main site and Reno). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ProcessStepsData } from './types';

export default function ProcessSteps({ s, c }: SectionProps<ProcessStepsData>) {
  return (
    <Box id="5efc5b7" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" c={c}>
      <HtmlBlock id="21a17ec" d={s.html} c={c} />
    </Box>
  );
}
