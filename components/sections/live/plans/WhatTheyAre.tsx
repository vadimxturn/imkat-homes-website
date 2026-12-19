// Elementor section f124c68 (pre-approved and pre-planned ADUs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { WhatTheyAreData } from './types';

const ITEMS_IDS = [
  { box: '6c46bda', box2: 'f4f4dfe', icon: 'b610573', box3: '5966268', title: '2ba68c2', text: '2b301cd' },
  { box: '99432d5', box2: '5c0245f', icon: '442112f', box3: '7a0103a', title: 'caa82ec', text: '58211bf' },
  { box: '7515167', box2: '1ba1e53', icon: '00b8192', box3: '46e18f3', title: '9de5aab', text: '6d58fa5' },
  { box: 'dbed840', box2: '2882c32', icon: 'ee9c8fb', box3: 'df0a9bc', title: '8403b75', text: '716f702' },
] as const;

export default function WhatTheyAre({ s, c }: SectionProps<WhatTheyAreData>) {
  return (
    <Box id="f124c68" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="3c23355" c={c}>
        <Text id="436d961" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="72609b1" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="09f8a8c" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="a9571d0" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Box id={id.box2} c={c}>
                <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                <Box id={id.box3} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} cls="elementor-widget__width-inherit" d={item.text} c={c} />
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
