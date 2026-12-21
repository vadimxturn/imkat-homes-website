// Elementor section 66959f6 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PracticalAdditionStrengthensData } from './types';

const ITEMS_IDS = [
  { box: '67dac6e', box2: '51b2f39', title: '8e176d7', text: 'df1db80', photo: '4bbef03' },
  { box: '32d5454', box2: 'b599db9', title: 'e08924c', text: 'ca4b633', photo: 'bc05992' },
] as const;

const ITEMS_2_IDS = [
  { box: 'fc1d074', box2: '010d602', title: '5240fb5', text: '7bd7305' },
  { box: '8447ef5', box2: '39add23', title: '77f5cbc', text: 'cd600b0' },
] as const;

export default function PracticalAdditionStrengthens({ s, c }: SectionProps<PracticalAdditionStrengthensData>) {
  return (
    <Box id="66959f6" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' c={c}>
      <Box id="c4ba739" c={c}>
        <Text id="f4c868a" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="98f9f55" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="143e46f" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="556797b" c={c}>
        <Box id="3b9af2f" settings='{"background_background":"classic"}' c={c}>
          <Heading id="362fe0b" d={s.title2} c={c} />
          <Text id="ef4e7dc" d={s.text2} c={c} />
        </Box>
        <Box id="fd641a4" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box2} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
                <Image id={id.photo} d={item.photo} c={c} />
              </Box>
            );
          })}
          <Box id="a9d489b" settings='{"background_background":"classic"}' c={c}>
            <Box id="3bd0dc5" c={c}>
              <Heading id="8d9fb23" d={s.title3} c={c} />
              <Text id="b134320" d={s.text3} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="ece8e3a" c={c}>
          {s.items2.map((item, i) => {
            const id = ITEMS_2_IDS[i]!;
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
