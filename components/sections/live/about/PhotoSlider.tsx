// Elementor section 9c55dc6 (about us). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock, Image } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PhotoSliderData } from './types';

export default function PhotoSlider({ s, c }: SectionProps<PhotoSliderData>) {
  return (
    <Box id="9c55dc6" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="c89dfb2" c={c}>
        <Image id="5c7a231" d={s.photo} c={c} />
        <HtmlBlock id="d8539bf" d={s.html} c={c} />
      </Box>
    </Box>
  );
}
