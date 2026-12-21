// Elementor section dccb6cd (the ADU process page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { JourneyData } from './types';

const ITEMS_IDS = [
  { box: '6cf0692', box2: '62375b7', title: 'f9cc05e', text: '5bc89d8', box3: '92727a6', text2: '2e4fb7c' },
  { box: 'fb95026', box2: '3fc5c45', title: '5442132', text: '56a1e67', box3: '4b98b49', text2: '874cd73' },
  { box: 'fd94892', box2: 'ff0359a', title: '8d0d6f1', text: 'e2228b2', box3: '3a2e9ca', text2: '4cb9832' },
  { box: 'b3e56d6', box2: '9a3b1a4', title: '81c855f', text: '2331ccd', box3: '3b456d3', text2: '96861b1' },
] as const;

export default function Journey({ s, c }: SectionProps<JourneyData>) {
  return (
    <Box id="dccb6cd" cls="e-con-full e-flex e-con e-parent" anchor="how-it-works" c={c}>
      <Box id="f4ff866" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Heading id="683b729" d={s.title} c={c} />
      </Box>
      <Box id="1e9a865" c={c}>
        <Box id="609b68c" settings='{"sticky":"top","sticky_on":["widescreen","desktop"],"sticky_offset":60,"sticky_parent":"yes","sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
          <Text id="8389cf5" cls="elementor-widget__width-auto" d={s.text} c={c} />
          <Heading id="59261df" d={s.title2} c={c} />
          <Text id="f36220c" d={s.text2} c={c} />
        </Box>
        <Box id="37eae8c" c={c}>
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
