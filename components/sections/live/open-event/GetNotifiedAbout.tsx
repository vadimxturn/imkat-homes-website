// Elementor section ffeaa38 (the events overview). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { GetNotifiedAboutData } from './types';

export default function GetNotifiedAbout({ s, c }: SectionProps<GetNotifiedAboutData>) {
  return (
    <Box id="ffeaa38" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="af2709c" settings='{"background_background":"classic"}' c={c} />
      <Box id="6f44b75" settings='{"background_background":"classic"}' c={c}>
        <Box id="db887ff" c={c}>
          <Text id="0665a0f" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="1d065f2" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="9f41858" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Button id="92b31da" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
