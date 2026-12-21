// Elementor section 027e595 (the home pages of the main site and Reno). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, FloorPlans, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ExploreModelsData } from './types';

export default function ExploreModels({ s, c }: SectionProps<ExploreModelsData>) {
  return (
    <Box id="027e595" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" c={c}>
      <Box id="45a8e3d" settings='{"background_background":"classic"}' c={c}>
        <Box id="1db59cb" c={c}>
          <Text id="0ff5945" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="13e4edb" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="2b9af9e" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <FloorPlans id="5d79507" cls="elementor-widget__width-inherit" d={s.plans} c={c} />
      </Box>
    </Box>
  );
}
