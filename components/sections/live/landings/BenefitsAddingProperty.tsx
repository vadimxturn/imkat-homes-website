// Elementor section 69dbff49 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BenefitsAddingPropertyData } from './types';

export default function BenefitsAddingProperty({ s, c }: SectionProps<BenefitsAddingPropertyData>) {
  return (
    <Box id="69dbff49" cls="e-con-full elementor-hidden-mobile e-flex e-con e-parent" c={c}>
      <Box id="4d368f05" settings='{"background_background":"classic"}' c={c} />
      <Box id="68b84b89" settings='{"background_background":"classic"}' c={c}>
        <Heading id="68a6fe9c" d={s.title} c={c} />
        <Text id="17868133" cls="elementor-widget__width-initial" d={s.text} c={c} />
        <IconList id="4cb8df43" cls="elementor-mobile-align-center elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <IconBox id="47498485" cls="elementor-position-inline-end elementor-mobile-position-inline-end elementor-view-default" d={s.card} c={c} />
      </Box>
    </Box>
  );
}
