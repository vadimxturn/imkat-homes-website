// Elementor section 654c6f60 (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ServingEntireBayData } from './types';

export default function ServingEntireBay({ s, c }: SectionProps<ServingEntireBayData>) {
  return (
    <Box id="654c6f60" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Heading id="ba9f06b" d={s.title} c={c} />
      <Text id="1c260831" d={s.text} c={c} />
      <HtmlBlock id="37e5034" d={s.html} c={c} />
    </Box>
  );
}
