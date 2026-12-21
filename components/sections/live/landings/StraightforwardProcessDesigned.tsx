// Elementor section 67588cc (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { StraightforwardProcessDesignedData } from './types';

const ITEMS_IDS = [
  { box: '9c711e9', box2: 'b52d207', box3: '943db54', box4: 'bc1dda4', eyebrow: 'c6bf670', title: '672cf92', title2: '62597ca', text: '4a4785f', photo: '2adc2b6' },
  { box: 'b3dbfe3', box2: '5651952', box3: 'c6c6204', box4: '2a3b537', eyebrow: '7783293', title: 'cf18932', title2: 'e61c84b', text: '31db7e3', photo: '05e9f9a' },
  { box: 'c3b54e8', box2: '9e079f9', box3: 'eaf6456', box4: '7329fa0', eyebrow: 'aba8c86', title: 'dbe3a60', title2: 'ff0cfd1', text: 'eca3d19', photo: '39d5745' },
] as const;

export default function StraightforwardProcessDesigned({ s, c }: SectionProps<StraightforwardProcessDesignedData>) {
  return (
    <Box id="67588cc" cls="e-con-full e-flex e-con e-parent" anchor="how-it-works" c={c}>
      <Box id="9e083c6" settings='{"background_background":"classic"}' c={c}>
        <Box id="2dd0f67" c={c}>
          <Text id="a80ca54" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="e7eb94c" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="7e39106" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="64671cc" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                  <Box id={id.box3} c={c}>
                    <Box id={id.box4} settings='{"background_background":"classic"}' c={c}>
                      <Text id={id.eyebrow} d={item.eyebrow} c={c} />
                    </Box>
                    <Heading id={id.title} cls="elementor-hidden-mobile" d={item.title} c={c} />
                    <Heading id={id.title2} cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={item.title} c={c} />
                    <Text id={id.text} d={item.text} c={c} />
                  </Box>
                  <Image id={id.photo} d={item.photo} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box id="a69c2db" c={c}>
          <Heading id="5b26d6b" d={s.title2} c={c} />
          <Button id="8474813" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
          <Box id="e46b840" c={c}>
            <Image id="3547be7" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
            <Text id="a348712" cls="elementor-widget-mobile__width-initial" d={s.text2} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
