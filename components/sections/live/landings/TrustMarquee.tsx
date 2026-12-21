// Elementor section 63a92d3 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { TrustMarqueeData } from './types';

export default function TrustMarquee({ s, c }: SectionProps<TrustMarqueeData>) {
  return (
    <Box id="63a92d3" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' c={c}>
      <HtmlBlock id="cb82161" d={s.html} c={c} />
    </Box>
  );
}
