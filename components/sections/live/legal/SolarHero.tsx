// Elementor section 9da7e2f (privacy policy and terms). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SolarHeroData } from './types';

export default function SolarHero({ s, c }: SectionProps<SolarHeroData>) {
  return (
    <Box id="9da7e2f" cls="e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Heading id="01dc798" d={s.title} c={c} />
    </Box>
  );
}
