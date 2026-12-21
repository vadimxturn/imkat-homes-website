// Elementor section f364406 (what a garage conversion costs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CostTableData } from './types';

export default function CostTable({ s, c }: SectionProps<CostTableData>) {
  return (
    <Box id="f364406" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="56cb7a5" c={c}>
        <Text id="3c02eef" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="c1af879" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="86ec9fc" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="8878343" c={c}>
        <HtmlBlock id="2d9a7bc" d={s.html} c={c} />
        <Text id="a3f14ef" cls="elementor-widget__width-inherit" d={s.text2} c={c} />
      </Box>
    </Box>
  );
}
