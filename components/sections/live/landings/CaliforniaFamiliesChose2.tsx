// Elementor section 044565a (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CaliforniaFamiliesChose2Data } from './types';

export default function CaliforniaFamiliesChose2({ s, c }: SectionProps<CaliforniaFamiliesChose2Data>) {
  return (
    <Box id="044565a" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="57b2a78" c={c}>
        <Text id="e3083da" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="cca1b0f" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="8c79454" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <HtmlBlock id="ff34054" cls="elementor-widget__width-initial" d={s.html} c={c} />
    </Box>
  );
}
