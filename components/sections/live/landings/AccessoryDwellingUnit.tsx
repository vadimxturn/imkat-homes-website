// Elementor section 91614cf (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AccessoryDwellingUnitData } from './types';

export default function AccessoryDwellingUnit({ s, c }: SectionProps<AccessoryDwellingUnitData>) {
  return (
    <Box id="91614cf" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="3fe8fe4" c={c}>
        <Box id="c752e78" c={c}>
          <Text id="cacd101" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="e52401d" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="da6d83e" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="285cfb4" c={c}>
          <Text id="bf42dd6" d={s.text2} c={c} />
          <IconList id="f719ae6" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        </Box>
      </Box>
      <Box id="0268bd5" c={c}>
        <Image id="64d5d8c" d={s.photo} c={c} />
      </Box>
    </Box>
  );
}
