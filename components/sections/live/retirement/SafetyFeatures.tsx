// Elementor section 12d0223 (ADUs for retirement). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SafetyFeaturesData } from './types';

export default function SafetyFeatures({ s, c }: SectionProps<SafetyFeaturesData>) {
  return (
    <Box id="12d0223" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="4955bc0" c={c}>
        <Box id="9b6f798" c={c}>
          <Text id="cbe3403" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="171f2e8" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="49cc48b" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <IconList id="3092038" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Button id="22bc4eb" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
      <Box id="08c5743" settings='{"background_background":"classic"}' c={c}>
        <Box id="be49272" c={c}>
          <Text id="3c42c91" cls="elementor-hidden-mobile" d={s.text2} c={c} />
          <Text id="3080f4f" cls="elementor-widget-mobile__width-initial elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.text2} c={c} />
          <Image id="7a7d9d1" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
