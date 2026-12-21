// Elementor section 431f6d3f (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { OngoingJobsData } from './types';

export default function OngoingJobs({ s, c }: SectionProps<OngoingJobsData>) {
  return (
    <Box id="431f6d3f" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Heading id="5177cd3" d={s.title} c={c} />
      <Text id="3dc4a7af" d={s.text} c={c} />
      <Image id="93fe723" d={s.photo} c={c} />
    </Box>
  );
}
