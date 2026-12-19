// Elementor section 9f98a77 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PhotoBannerData } from './types';

export default function PhotoBanner({ s, c }: SectionProps<PhotoBannerData>) {
  return (
    <Box id="9f98a77" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="946e631" settings='{"background_background":"classic"}' c={c}>
        <Box id="6573227" c={c}>
          <Text id="9ec232c" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="ad838c1" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="858a2e3" cls="elementor-widget__width-inherit" d={s.text} c={c} />
          <IconList id="650a736" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Button id="0431350" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
          {s.text2 && <Text id="0b6cd58" d={s.text2} c={c} />}
          {s.photo && <Image id="9e12dd6" d={s.photo} c={c} />}
        </Box>
        <Image id="2ca8a39" cls="elementor-absolute" settings='{"_position":"absolute"}' eager={1} d={s.photo2} c={c} />
      </Box>
    </Box>
  );
}
