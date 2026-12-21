// Elementor section ba072c6 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AdusMarqueeData } from './types';

export default function AdusMarquee({ s, c }: SectionProps<AdusMarqueeData>) {
  return (
    <Box id="ba072c6" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' c={c}>
      <HtmlBlock id="d2449d9" d={s.html} c={c} />
    </Box>
  );
}
