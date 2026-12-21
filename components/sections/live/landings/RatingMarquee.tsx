// Elementor section 040ea7f (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { RatingMarqueeData } from './types';

export default function RatingMarquee({ s, c }: SectionProps<RatingMarqueeData>) {
  return (
    <Box id="040ea7f" cls="e-con-full e-transform elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" settings='{"_transform_rotateZ_effect":{"unit":"px","size":0,"sizes":[]},"_transform_rotateZ_effect_widescreen":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_tablet":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_mobile":{"unit":"deg","size":"","sizes":[]}}' c={c}>
      <HtmlBlock id="7a7393b" cls="e-transform" settings='{"_transform_rotateZ_effect":{"unit":"px","size":-5,"sizes":[]},"_transform_rotateZ_effect_widescreen":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_tablet":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_mobile":{"unit":"deg","size":"","sizes":[]}}' eager={4} d={s.html} c={c} />
    </Box>
  );
}
