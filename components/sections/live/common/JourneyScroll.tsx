// Elementor section 19eeda29 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { JourneyScrollData } from './types';

export default function JourneyScroll({ s, c }: SectionProps<JourneyScrollData>) {
  return (
    <Box id="19eeda29" cls="e-con-full e-flex e-con e-parent" c={c}>
      <HtmlBlock id="60c1a6b0" d={s.html} c={c} />
    </Box>
  );
}
