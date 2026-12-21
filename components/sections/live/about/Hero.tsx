// Elementor section c74d096 (about us). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="c74d096" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="93f5f9c" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Heading id="0fc6cda" d={s.title} c={c} />
        <Text id="b6d3b8d" d={s.text} c={c} />
      </Box>
    </Box>
  );
}
