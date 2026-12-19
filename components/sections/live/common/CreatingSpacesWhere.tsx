// Elementor section 2ed786f0 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CreatingSpacesWhereData } from './types';

export default function CreatingSpacesWhere({ s, c }: SectionProps<CreatingSpacesWhereData>) {
  return (
    <Box id="2ed786f0" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="69961308" settings='{"background_background":"classic"}' c={c}>
        <Heading id="17f22355" d={s.title} c={c} />
        <Text id="312e5965" d={s.text} c={c} />
        <Button id="627e7f78" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
