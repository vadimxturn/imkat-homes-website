// Elementor section 65587c64 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { RatingMarquee2Data } from './types';

export default function RatingMarquee2({ s, c }: SectionProps<RatingMarquee2Data>) {
  return (
    <Box id="65587c64" cls="e-con-full e-transform elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" settings='{"_transform_rotateZ_effect":{"unit":"px","size":4,"sizes":[]},"_transform_rotateZ_effect_widescreen":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_tablet":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_mobile":{"unit":"deg","size":"","sizes":[]}}' c={c}>
      <HtmlBlock id="ffc75d1" cls="e-transform" settings='{"_transform_rotateZ_effect":{"unit":"px","size":"","sizes":[]},"_transform_rotateZ_effect_widescreen":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_tablet":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_mobile":{"unit":"deg","size":"","sizes":[]}}' d={s.html} c={c} />
    </Box>
  );
}
