// Elementor section 3755fc42 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Spacer, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FreeSolarValidData } from './types';

export default function FreeSolarValid({ s, c }: SectionProps<FreeSolarValidData>) {
  return (
    <Box id="3755fc42" cls="e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="26ff257e" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <Heading id="32a33b5" d={s.title} c={c} />
      </Box>
      <Heading id="55f70723" cls="elementor-widget__width-initial" d={s.title2} c={c} />
      <Text id="f878273" cls="elementor-widget__width-initial" d={s.text} c={c} />
      <Box id="177ccc93" cls="e-grid e-con-full e-con e-child" c={c}>
        <Button id="516cd96e" cls="elementor-align-right elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
        <Button id="1395b3fc" cls="elementor-align-left elementor-mobile-align-center" d={s.button2} c={c} />
      </Box>
      <Text id="1e2c67ef" d={s.text2} c={c} />
      <Spacer id="315ebb72" cls="elementor-hidden-mobile" d={s.spacer} c={c} />
    </Box>
  );
}
