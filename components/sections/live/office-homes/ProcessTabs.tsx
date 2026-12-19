// Elementor section 5efc5b7 (the home pages of the offices and Reno). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ProcessTabsData } from './types';

export default function ProcessTabs({ s, c }: SectionProps<ProcessTabsData>) {
  return (
    <Box id="5efc5b7" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" c={c}>
      <HtmlBlock id="21a17ec" d={s.html} c={c} />
    </Box>
  );
}
