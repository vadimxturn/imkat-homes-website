// Elementor section 16cc441 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Models, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ModelEveryBackyardData } from './types';

export default function ModelEveryBackyard({ s, c }: SectionProps<ModelEveryBackyardData>) {
  return (
    <Box id="16cc441" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Heading id="fc43452" d={s.title} c={c} />
      <Text id="51bf433" d={s.text} c={c} />
      <Models id="429c8de" cls="elementor-widget__width-inherit landing-models" d={s.models} c={c} />
    </Box>
  );
}
