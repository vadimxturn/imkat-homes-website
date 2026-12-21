// Elementor section 2dcfe1bc (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { GetStartedData } from './types';

const ITEMS_IDS = [
  { box: '70e39b62', photo: '2e130cd1', title: '1e583fcc', text: '797f26c9' },
  { box: '3cae8d4c', photo: '1927c7fe', title: '7c1ee799', text: '5800b8b0' },
  { box: '183c13d0', photo: '52024137', title: '70015fa0', text: '136cad77' },
  { box: '1526807f', photo: '3a63fa9', title: '6ec036e6', text: '6d2322e5' },
] as const;

export default function GetStarted({ s, c }: SectionProps<GetStartedData>) {
  return (
    <Box id="2dcfe1bc" c={c}>
      <Text id="c62d428" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
      <Heading id="7a49853" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
      <Text id="1e40eb2e" cls="elementor-widget-mobile__width-initial" d={s.text} c={c} />
      <Box id="140dc63c" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
              <Image id={id.photo} d={item.photo} c={c} />
              <Heading id={id.title} d={item.title} c={c} />
              <Text id={id.text} cls="elementor-widget__width-initial" d={item.text} c={c} />
            </Box>
          );
        })}
      </Box>
      <Box id="aafede6" settings='{"background_background":"classic"}' to={s.link} c={c}>
        <Heading id="4a96778" d={s.title2} c={c} />
        <IconList id="bf95a43" cls="elementor-icon-list--layout-inline elementor-list-item-link-full_width" d={s.list} c={c} />
      </Box>
    </Box>
  );
}
