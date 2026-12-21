// Elementor section 5af2c5f2 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Tabs, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { EndlessPossibilitiesData } from './types';

const ITEMS_IDS = [
  { box: '63d49b60', box2: '5b0275d7', box3: '35276f3', title: '67241964', title2: '55082590', text: '284be700' },
  { box: '4653cea9', box2: '13d63d40', box3: '52839d4b', title: '707e7e38', title2: 'a09f241', text: '7249e7a0' },
  { box: '7206e588', box2: 'e62184', box3: '3b23d9c5', title: '10ea029', title2: '7abce6c6', text: '2dcfb051' },
  { box: 'f550b2b', box2: '56b858d0', box3: '464cc24d', title: '75fdd0af', title2: '62276563', text: '5566e6b6' },
] as const;

const ITEMS_2_IDS = [
  { box: '1b5d648', box2: '4f119b51', box3: '50f6773b', title: '6f5424ac', title2: '581871a5', text: '4fb22113' },
  { box: '6b7ce678', box2: '72b95e12', box3: '3a133410', title: '7be805c4', title2: '44692545', text: '62c45999' },
] as const;

export default function EndlessPossibilities({ s, c }: SectionProps<EndlessPossibilitiesData>) {
  return (
    <Box id="5af2c5f2" cls="relux-process e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Heading id="41e7e06a" d={s.title} c={c} />
      <Tabs id="446580b8" cls="e-n-tabs-mobile elementor-widget elementor-widget-n-tabs" settings='{"horizontal_scroll":"disable"}' d={s.tabs} c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
              <Box id={id.box2} cls="e-grid e-con-full e-con e-child" c={c}>
                <Box id={id.box3} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Heading id={id.title2} d={item.title2} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
              </Box>
            </Box>
          );
        })}
        {s.items2.map((item, i) => {
          const id = ITEMS_2_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} cls="e-flex e-con-boxed e-con e-child" settings='{"background_background":"classic"}' c={c}>
              <Box id={id.box2} cls="e-grid e-con-full e-con e-child" c={c}>
                <Box id={id.box3} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Heading id={id.title2} d={item.title2} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
              </Box>
            </Box>
          );
        })}
      </Tabs>
      <Text id="2096425a" d={s.text} c={c} />
      <Image id="7ef817b" d={s.photo} c={c} />
    </Box>
  );
}
