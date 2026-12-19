// Elementor section 661551f5 (the second home page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, FloorPlans, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FloorPlanCardsData } from './types';

export default function FloorPlanCards({ s, c }: SectionProps<FloorPlanCardsData>) {
  return (
    <Box id="661551f5" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="7160c022" settings='{"background_background":"classic"}' c={c}>
        <Box id="78d80d68" c={c}>
          <Text id="3a5132ef" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="1d9fb459" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="426be82a" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <FloorPlans id="61a7995f" d={s.plans} c={c} />
      </Box>
    </Box>
  );
}
