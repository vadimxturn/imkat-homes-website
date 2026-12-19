// Elementor section 93438e0 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PackageCardsData } from './types';

export default function PackageCards({ s, c }: SectionProps<PackageCardsData>) {
  return (
    <Box id="93438e0" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="251c9fd" settings='{"background_background":"classic"}' c={c}>
        <Box id="8e3bc0c" c={c}>
          <Heading id="a970579" cls="elementor-widget__width-initial" d={s.title} c={c} />
          <Text id="140fdf6" cls="elementor-widget__width-inherit" d={s.text} c={c} />
          <Button id="2270daa" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
        </Box>
      </Box>
      <Image id="2bdb2bf" cls="elementor-absolute elementor-hidden-mobile" settings='{"_position":"absolute"}' d={s.photo} c={c} />
      <Image id="6a270e0" cls="elementor-absolute elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" settings='{"_position":"absolute"}' d={s.photo2} c={c} />
    </Box>
  );
}
