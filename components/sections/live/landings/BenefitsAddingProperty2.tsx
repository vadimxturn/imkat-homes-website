// Elementor section 6f0a4539 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BenefitsAddingProperty2Data } from './types';

export default function BenefitsAddingProperty2({ s, c }: SectionProps<BenefitsAddingProperty2Data>) {
  return (
    <Box id="6f0a4539" cls="elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="2d6ea16" settings='{"background_background":"classic"}' c={c}>
        <Heading id="8acf351" d={s.title} c={c} />
        <Text id="7129ff05" cls="elementor-widget__width-initial" d={s.text} c={c} />
        <IconList id="481c542d" cls="elementor-mobile-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <IconBox id="279640e4" cls="elementor-position-inline-end elementor-mobile-position-inline-end elementor-view-default" d={s.card} c={c} />
        <Image id="6a9d455c" eager={1} d={s.photo} c={c} />
      </Box>
    </Box>
  );
}
