// Elementor section 487c6594 (the city lists of the offices). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ReasonsData } from './types';

const ITEMS_IDS = [
  { box: '4f7999d9', photo: '7bb38520', title: '150a76f8', text: '55f3f67c' },
  { box: 'b078445', photo: '2bbe8fc5', title: '5997fad', text: '6442d5b7' },
  { box: '57e75061', photo: '74de7aca', title: '28c84ae', text: '7b24ff08' },
  { box: '237c6f82', photo: '2d1c656c', title: '4286099e', text: '2b70f418' },
] as const;

export default function Reasons({ s, c }: SectionProps<ReasonsData>) {
  return (
    <Box id="487c6594" cls="e-con-full adu-city-section adu-cities-why e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="43e46c9a" cls="adu-cities-why__headwrap e-flex e-con-boxed e-con e-child" c={c}>
        <Text id="705d62a2" cls="adu-city-badge elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="2187df71" cls="adu-cities-why__title adu-title" d={s.title} c={c} />
        <Text id="387b6694" cls="adu-cities-why__sub" d={s.text} c={c} />
      </Box>
      <Box id="5670987" cls="adu-cities-why__cols e-flex e-con-boxed e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} cls="e-con-full adu-cities-why__col e-flex e-con e-child" c={c}>
              <Image id={id.photo} cls="adu-cities-why__img" eager={i < 2 ? 1 : 0} d={item.photo} c={c} />
              <Heading id={id.title} cls="adu-cities-why__col-title" d={item.title} c={c} />
              <Text id={id.text} cls="adu-cities-why__col-text" d={item.text} c={c} />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
