// Elementor section ea81976 (thank-you pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { Hero2Data } from './types';

export default function Hero2({ s, c }: SectionProps<Hero2Data>) {
  return (
    <Box id="ea81976" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="f9bf0d8" c={c}>
        <Image id="2266161" d={s.photo} c={c} />
        <Box id="1887084" c={c}>
          <Text id="f83fa6c" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="af7cae9" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="7e5a905" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="e11e8cd" c={c}>
          <Button id="b58d70c" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
          <Button id="2753fea" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button2} c={c} />
          {s.button3 && <Button id="0a11e08" cls="elementor-align-left elementor-mobile-align-justify" d={s.button3} c={c} />}
        </Box>
      </Box>
    </Box>
  );
}
