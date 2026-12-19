// Elementor section 56cb074 (thank-you pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ThanksData } from './types';

export default function Thanks({ s, c }: SectionProps<ThanksData>) {
  return (
    <Box id="56cb074" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Heading id="ef4d62f" d={s.title} c={c} />
      <Text id="1616489" cls="elementor-widget__width-initial" d={s.text} c={c} />
    </Box>
  );
}
