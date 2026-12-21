// Elementor section 43245857 (the city lists of the offices). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { OneTeamData } from './types';

const ITEMS_IDS = [
  { box: '7860a192', box2: '3841fe2e', photo: '7dde85a2', box3: 'ba7f575', box4: '849595d', photo2: '7752de18', title: '6c3830f9', text: '6205d313' },
  { box: '30a8973b', box2: '6f1df4d9', photo: '374a940c', box3: '771ff786', box4: '30dccaa7', photo2: 'bd452c9', title: '59c97262', text: '2064454b' },
] as const;

export default function OneTeam({ s, c }: SectionProps<OneTeamData>) {
  return (
    <Box id="43245857" cls="adu-city-section adu-cities-dual e-flex e-con-boxed e-con e-parent" c={c}>
      {s.items.map((item, i) => {
        const id = ITEMS_IDS[i]!;
        return (
          <Box key={id.box} id={id.box} cls="e-con-full adu-cities-dual__card e-flex e-con e-child" c={c}>
            <Box id={id.box2} cls="e-con-full adu-cities-dual__photo-box e-flex e-con e-child" c={c}>
              <Image id={id.photo} cls="adu-cities-dual__photo" d={item.photo} c={c} />
            </Box>
            <Box id={id.box3} cls="e-con-full adu-cities-dual__body e-flex e-con e-child" c={c}>
              <Box id={id.box4} cls="e-con-full adu-cities-dual__titlerow e-flex e-con e-child" c={c}>
                <Image id={id.photo2} cls="adu-cities-dual__icon" d={item.photo2} c={c} />
                <Heading id={id.title} cls="adu-cities-dual__title" d={item.title} c={c} />
              </Box>
              <Text id={id.text} cls="adu-cities-dual__text" d={item.text} c={c} />
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
