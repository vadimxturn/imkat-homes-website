// Elementor section 23fbb6d (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Models, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ViewModelsData } from './types';

export default function ViewModels({ s, c }: SectionProps<ViewModelsData>) {
  return (
    <Box id="23fbb6d" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="6256547f" c={c}>
        <Text id="db83b10" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="623538f0" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
        <Text id="2a05c6fa" cls="elementor-widget-mobile__width-initial" d={s.text} c={c} />
      </Box>
      <Models id="cb878b0" cls="landing-models" d={s.models} c={c} />
    </Box>
  );
}
