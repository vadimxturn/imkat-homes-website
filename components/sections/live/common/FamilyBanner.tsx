// Elementor section dc0efcf (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FamilyBannerData } from './types';

export default function FamilyBanner({ s, c }: SectionProps<FamilyBannerData>) {
  return (
    <Box id="dc0efcf" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="a80d91d" settings='{"background_background":"classic"}' c={c}>
        <Heading id="982c0fd" d={s.title} c={c} />
        <Text id="8167f36" d={s.text} c={c} />
        <Button id="1e546c0" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
