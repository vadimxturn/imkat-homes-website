// Elementor section 802b7da (about us). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { MilestonesData } from './types';

export default function Milestones({ s, c }: SectionProps<MilestonesData>) {
  return (
    <Box id="802b7da" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="7cd0868" settings='{"background_background":"classic"}' c={c}>
        <Heading id="7e30377" d={s.title} c={c} />
        <Text id="fb0bd20" d={s.text} c={c} />
      </Box>
      <Box id="cb8b3f4" settings='{"background_background":"classic"}' c={c} />
    </Box>
  );
}
