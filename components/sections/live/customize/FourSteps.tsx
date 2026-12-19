// Elementor section 83e730e (the custom ADU page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FourStepsData } from './types';

const ITEMS_IDS = [
  { box: '6a5b3f7', photo: 'dcf0c44', photo2: '50a1087', box2: 'bb736d2', title: 'b2326aa', text: 'cee2f9f' },
  { box: '97977c1', photo: '1f5ca75', photo2: '0884b5a', box2: '1907352', title: 'e89a4fd', text: '1fe9fdd' },
] as const;

const ITEMS_2_IDS = [
  { box: '983473d', photo: 'cf2a727', box2: '494e403', title: '736b2de', text: 'c5ef95f' },
  { box: '55a1b6c', photo: '2f89f3e', box2: 'ef92252', title: 'b9f658f', text: 'afa19ff' },
] as const;

export default function FourSteps({ s, c }: SectionProps<FourStepsData>) {
  return (
    <Box id="83e730e" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="9ff3c4d" c={c}>
        <Text id="fa69107" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="ff0d473" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="1bb9c83" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="0289f07" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Image id={id.photo} cls="elementor-hidden-mobile" eager={1} d={item.photo} c={c} />
              <Image id={id.photo2} cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={item.photo2} c={c} />
              <Box id={id.box2} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Text id={id.text} d={item.text} c={c} />
              </Box>
            </Box>
          );
        })}
        {s.items2.map((item, i) => {
          const id = ITEMS_2_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Image id={id.photo} d={item.photo} c={c} />
              <Box id={id.box2} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Text id={id.text} d={item.text} c={c} />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
