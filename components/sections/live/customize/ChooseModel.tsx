// Elementor section cac208b (the custom ADU page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, ModelFilter, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ChooseModelData } from './types';

export default function ChooseModel({ s, c }: SectionProps<ChooseModelData>) {
  return (
    <Box id="cac208b" cls="e-con-full e-flex e-con e-parent" anchor="choose-model" c={c}>
      <Box id="6519005" c={c}>
        <Text id="0854f14" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="54b65a7" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="8b276ba" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="144e265" c={c}>
        <ModelFilter id="24fbd80" d={s.models} c={c} />
      </Box>
    </Box>
  );
}
