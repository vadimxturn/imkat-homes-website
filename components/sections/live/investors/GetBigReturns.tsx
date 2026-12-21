// Elementor section e4a70f2 (ADUs for investors). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { GetBigReturnsData } from './types';

export default function GetBigReturns({ s, c }: SectionProps<GetBigReturnsData>) {
  return (
    <Box id="e4a70f2" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="8f4a193" c={c}>
        <Text id="4e0e8e4" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="507de12" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="1ec5760" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="5969002" c={c}>
        <Box id="6ce7e85" settings='{"background_background":"classic"}' c={c}>
          <Box id="bb75eb1" settings='{"background_background":"classic"}' c={c}>
            <Box id="a1509ae" c={c}>
              <Heading id="7e44f6c" d={s.title2} c={c} />
              <Text id="509a091" d={s.text2} c={c} />
            </Box>
          </Box>
          <Box id="2e1b020" settings='{"background_background":"classic"}' c={c}>
            <Box id="8f3edc9" c={c}>
              <Box id="8c128cd" c={c}>
                <Text id="68f9147" d={s.text3} c={c} />
              </Box>
              <Box id="89e1e31" c={c}>
                <Text id="f47468d" d={s.text4} c={c} />
              </Box>
            </Box>
            <Box id="ed605c0" c={c}>
              <Heading id="45f54ad" d={s.title3} c={c} />
              <Text id="74e361b" d={s.text5} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="2320622" c={c}>
          <Box id="871fcba" settings='{"background_background":"classic"}' c={c}>
            <Box id="bd929e3" c={c}>
              <Heading id="f424eb5" d={s.title4} c={c} />
              <Text id="cb26965" d={s.text6} c={c} />
            </Box>
          </Box>
          <Box id="2c58d6d" settings='{"background_background":"classic"}' c={c}>
            <Box id="e1d5384" settings='{"background_background":"classic"}' c={c}>
              <Heading id="0fbc6e5" d={s.title5} c={c} />
            </Box>
          </Box>
          <Box id="f1ca11d" settings='{"background_background":"classic"}' c={c}>
            <Box id="68f0b48" c={c}>
              <Heading id="566d8f9" d={s.title6} c={c} />
              <Text id="d0ea29d" d={s.text7} c={c} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
