// Elementor section 61f2238 (the ADU process page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FirstStepsData } from './types';

const ITEMS_IDS = [
  { box: '9ddf26b', box2: 'fccd32a', title: 'ae77899', text: '06cf9ea', box3: '6bfd0b8', text2: 'a339008' },
  { box: '438861b', box2: '612f230', title: 'e6c3d78', text: 'de94eab', box3: '05576c7', text2: 'd7371c1' },
  { box: '5330190', box2: 'bc6b707', title: '01a23bd', text: 'b503121', box3: '443d5fe', text2: 'e33b2a2' },
  { box: '62c96f8', box2: '4d32ad9', title: '0e67de4', text: '5b81563', box3: '679ca26', text2: '2a4fea2' },
] as const;

export default function FirstSteps({ s, c }: SectionProps<FirstStepsData>) {
  return (
    <Box id="61f2238" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="286eee9" c={c}>
        <Box id="300600b" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                  <Box id={id.box3} settings='{"background_background":"classic","position":"absolute"}' c={c}>
                    <Text id={id.text2} d={item.text2} c={c} />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box id="9194499" settings='{"sticky":"top","sticky_on":["widescreen","desktop"],"sticky_offset":60,"sticky_parent":"yes","sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
          <Text id="1ac0b54" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="9c53242" d={s.title} c={c} />
          <Text id="f3a6e4e" d={s.text} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
