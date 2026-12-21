// Elementor section f96f401 (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, OfficeCities } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { RenoCitiesData } from './types';

export default function RenoCities({ s, c }: SectionProps<RenoCitiesData>) {
  return (
    <Box id="f96f401" cls="e-con-full e-flex e-con e-parent" anchor="cities" c={c}>
      <OfficeCities id="3a1ca02" eager={4} d={s.cities} c={c} />
    </Box>
  );
}
