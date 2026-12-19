// Elementor section 6f3eb39 (the ADU process page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LastStepsData } from './types';

const ITEMS_IDS = [
  { box: '25547c1', box2: '1ba2cc1', title: 'f362499', text: 'd922d06', box3: '29c6ea0', text2: '63525f2' },
  { box: '371abcf', box2: '025cd2a', title: '1ee1645', text: 'b59d375', box3: 'f1c09ab', text2: '4d9a321' },
  { box: '2eeef72', box2: '9ba077f', title: '2df6033', text: '6a1dcdb', box3: '63d7f64', text2: 'f01b3bf' },
] as const;

export default function LastSteps({ s, c }: SectionProps<LastStepsData>) {
  return (
    <Box id="6f3eb39" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="be7df23" c={c}>
        <Box id="81a6e15" settings='{"sticky":"top","sticky_on":["widescreen","desktop"],"sticky_offset":60,"sticky_parent":"yes","sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
          <Text id="aebb1f2" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="07377c5" d={s.title} c={c} />
          <Text id="1c31f36" d={s.text} c={c} />
        </Box>
        <Box id="36aa025" c={c}>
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
      </Box>
    </Box>
  );
}
