// Elementor section 5834d77 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FinanceBannerData } from './types';

export default function FinanceBanner({ s, c }: SectionProps<FinanceBannerData>) {
  return (
    <Box id="5834d77" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="ff350e8" settings='{"background_background":"classic"}' c={c} />
      <Box id="9b60c45" c={c}>
        <Box id="5156252" c={c}>
          <Text id="7a8f196" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="c17bedd" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="a553923" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        {s.list && <IconList id="92c5b5e" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />}
        <Button id="2c60063" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
