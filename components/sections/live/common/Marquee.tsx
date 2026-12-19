// Elementor section c3d2d00 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { MarqueeData } from './types';

export default function Marquee({ s, c }: SectionProps<MarqueeData>) {
  return (
    <Box id="c3d2d00" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="b8c3b47" settings='{"background_background":"classic"}' c={c}>
        <HtmlBlock id="7afee5e" d={s.html} c={c} />
      </Box>
    </Box>
  );
}
