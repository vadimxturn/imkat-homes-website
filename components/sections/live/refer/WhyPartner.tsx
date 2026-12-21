// Elementor section 9b08d80 (refer a client). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { WhyPartnerData } from './types';

export default function WhyPartner({ s, c }: SectionProps<WhyPartnerData>) {
  return (
    <Box id="9b08d80" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="e04db93" c={c}>
        <Text id="256148b" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="a8d1c8d" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="1c64552" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="b9de2c1" c={c}>
        <Box id="c613e4c" settings='{"background_background":"classic"}' c={c}>
          <Box id="b0bb2d9" settings='{"background_background":"classic"}' c={c}>
            <Box id="4e200a7" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
              <Heading id="5812d74" d={s.title2} c={c} />
              <Text id="c0e4b7a" d={s.text2} c={c} />
            </Box>
          </Box>
          <Box id="f4f57ed" settings='{"background_background":"classic"}' c={c}>
            <Box id="6dafe63" c={c}>
              <Heading id="1af57de" d={s.title3} c={c} />
              <Text id="bf771d9" d={s.text3} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="fe4c7ab" c={c}>
          <Box id="7689dc6" settings='{"background_background":"classic"}' c={c}>
            <Box id="0ef2e30" c={c}>
              <Heading id="6049d23" d={s.title4} c={c} />
              <Text id="2166b29" d={s.text4} c={c} />
            </Box>
          </Box>
          <Box id="2f7c813" settings='{"background_background":"classic"}' c={c}>
            <Box id="1949ee0" settings='{"background_background":"classic"}' c={c}>
              <Heading id="92eb120" d={s.title5} c={c} />
              <Text id="9bc7ba2" d={s.text5} c={c} />
            </Box>
            <Image id="9793201" d={s.photo} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
