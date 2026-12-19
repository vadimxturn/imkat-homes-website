// Elementor section 3be13640 (privacy policy and terms). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="3be13640" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="543bfbf" settings='{"background_background":"classic"}' c={c}>
        <Heading id="17d2a0d" d={s.title} c={c} />
      </Box>
    </Box>
  );
}
