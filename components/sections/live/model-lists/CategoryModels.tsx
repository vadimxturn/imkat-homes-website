// Elementor section df96333 (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, ModelFilter, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CategoryModelsData } from './types';

export default function CategoryModels({ s, c }: SectionProps<CategoryModelsData>) {
  return (
    <Box id="df96333" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="99c6495" c={c}>
        <Text id="43806ab" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="a312fcf" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        {s.title2 && <Heading id="527dabb" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop" d={s.title2} c={c} />}
        <Text id="528f936" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <ModelFilter id="7fcade6" d={s.models} c={c} />
    </Box>
  );
}
