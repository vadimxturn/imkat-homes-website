// Elementor section 27be033 (ADU design, engineering, permits and pre-construction). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { NextStepsData } from './types';

const ITEMS_IDS = [
  { box: '49a148b', icon: '42402f5', box2: '41f0769', title: '435420b', text: 'dde3b1b', button: 'cd78a06' },
  { box: '56a36de', icon: '357c795', box2: 'ffaa4f3', title: '5895412', text: 'fb4de8b', button: '4bc0b1d' },
  { box: 'dfafc2d', icon: 'b9449d3', box2: '58f5767', title: '89d864d', text: '5cae551', button: 'e5a0186' },
] as const;

export default function NextSteps({ s, c }: SectionProps<NextStepsData>) {
  return (
    <Box id="27be033" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="20d6945" c={c}>
        <Text id="3f98b3b" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="7df546c" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
        {s.title2 && <Heading id="896e359" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />}
        <Text id="05d24fe" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="18900c8" c={c}>
        {s.items?.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
              <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
              <Box id={id.box2} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Text id={id.text} d={item.text} c={c} />
                <Button id={id.button} cls="elementor-align-justify elementor-mobile-align-justify" d={item.button} c={c} />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
