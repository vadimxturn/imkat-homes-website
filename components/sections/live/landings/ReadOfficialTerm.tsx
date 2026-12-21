// Elementor section 77c6f185 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ReadOfficialTermData } from './types';

export default function ReadOfficialTerm({ s, c }: SectionProps<ReadOfficialTermData>) {
  return (
    <Box id="77c6f185" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="724f1071" settings='{"background_background":"classic"}' c={c}>
        <Heading id="5962615f" d={s.title} c={c} />
        <Text id="48f969d6" cls="elementor-widget__width-initial" d={s.text} c={c} />
        <Heading id="159289b" d={s.title2} c={c} />
      </Box>
    </Box>
  );
}
