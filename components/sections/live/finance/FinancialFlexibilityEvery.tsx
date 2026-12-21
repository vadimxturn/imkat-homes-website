// Elementor section 7f4d398 (ADU financing). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FinancialFlexibilityEveryData } from './types';

export default function FinancialFlexibilityEvery({ s, c }: SectionProps<FinancialFlexibilityEveryData>) {
  return (
    <Box id="7f4d398" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="6ff90af" c={c}>
        <Text id="ed3d67f" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="cfb5017" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="f68d7d4" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="8b12216" c={c}>
        <Box id="68d1c62" settings='{"background_background":"classic"}' c={c}>
          <Box id="f3d6662" settings='{"background_background":"classic"}' c={c}>
            <Box id="a844d86" c={c}>
              <Heading id="12bae49" d={s.title2} c={c} />
              <Text id="af2b5c2" d={s.text2} c={c} />
            </Box>
          </Box>
          <Box id="438491f" settings='{"background_background":"classic"}' c={c}>
            <Image id="2db9878" eager={1} d={s.photo} c={c} />
            <Box id="06d740d" c={c}>
              <Heading id="243cde1" d={s.title3} c={c} />
              <Text id="cd0d15d" d={s.text3} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="e9cfa34" c={c}>
          <Box id="922f982" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="b9a5a58" c={c}>
              <Heading id="1b10c26" d={s.title4} c={c} />
              <Text id="6874c99" d={s.text4} c={c} />
            </Box>
          </Box>
          <Box id="9908ba1" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Image id="cf7693c" eager={1} d={s.photo2} c={c} />
            <Box id="d6c9d4a" c={c}>
              <Heading id="76c3cc7" d={s.title5} c={c} />
              <Text id="b09df42" d={s.text4} c={c} />
            </Box>
          </Box>
          <Box id="d122694" settings='{"background_background":"classic"}' c={c}>
            <Box id="a446baf" c={c}>
              <Image id="f35ab50" eager={1} d={s.photo3} c={c} />
            </Box>
            <Box id="d71206d" settings='{"background_background":"classic"}' c={c}>
              <Heading id="4ab7609" d={s.title6} c={c} />
              <Text id="3e00d34" d={s.text5} c={c} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
