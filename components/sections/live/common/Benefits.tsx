// Elementor section b1ce8d4 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BenefitsData } from './types';

const ITEMS_IDS = [
  { box: '95b4427', box2: '16d1532', title: 'fd5b14f', text: 'b58760b' },
  { box: 'e192dc0', box2: '23eb26c', title: '284ca7d', text: 'fd7359e' },
] as const;

export default function Benefits({ s, c }: SectionProps<BenefitsData>) {
  return (
    <Box id="b1ce8d4" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="ddb3084" c={c}>
        <Text id="d3dee3e" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="2f522a4" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="9780b8d" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="29cfd85" c={c}>
        <Box id="bbe113a" settings='{"background_background":"classic"}' c={c}>
          <Heading id="abda727" d={s.title2} c={c} />
          <Text id="761f90c" d={s.text2} c={c} />
        </Box>
        <Box id="22bea7f" c={c}>
          <Box id="83f701a" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="e707548" c={c}>
              <Heading id="abc2ab9" d={s.title3} c={c} />
              <Text id="5679343" d={s.text3} c={c} />
            </Box>
            <Image id="a81f3ea" eager={1} d={s.photo} c={c} />
          </Box>
          <Box id="652a413" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="2f797dc" c={c}>
              <Heading id="41fc521" d={s.title4} c={c} />
              <Text id="a70add9" d={s.text4} c={c} />
            </Box>
            {s.photo2 && <Image id="f305340" eager={1} d={s.photo2} c={c} />}
          </Box>
          <Box id="51efe00" settings='{"background_background":"classic"}' c={c}>
            <Box id="6fd14f2" c={c}>
              <Heading id="bb5e110" d={s.title5} c={c} />
              <Text id="1620ef8" d={s.text5} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="aaa778f" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box2} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
