// Elementor section 82a2cd4 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LicensedInsuredCertifiedData } from './types';

export default function LicensedInsuredCertified({ s, c }: SectionProps<LicensedInsuredCertifiedData>) {
  return (
    <Box id="82a2cd4" c={c}>
      <Heading id="30b0483" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
      <Text id="e9960c8" cls="elementor-widget-mobile__width-initial" d={s.text} c={c} />
    </Box>
  );
}
