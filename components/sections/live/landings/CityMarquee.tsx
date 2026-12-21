// Elementor section 2dc3d50 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CityMarqueeData } from './types';

export default function CityMarquee({ s, c }: SectionProps<CityMarqueeData>) {
  return (
    <Box id="2dc3d50" cls="e-con-full e-transform elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent" settings='{"_transform_rotateZ_effect":{"unit":"px","size":4,"sizes":[]},"_transform_rotateZ_effect_widescreen":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_tablet":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_mobile":{"unit":"deg","size":"","sizes":[]}}' c={c}>
      <HtmlBlock id="04c3238" cls="e-transform" settings='{"_transform_rotateZ_effect":{"unit":"px","size":"","sizes":[]},"_transform_rotateZ_effect_widescreen":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_tablet":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_mobile":{"unit":"deg","size":"","sizes":[]}}' d={s.html} c={c} />
    </Box>
  );
}
