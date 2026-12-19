// Elementor section 7d8142f0 (the city lists of the offices). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CityCardsData } from './types';

const ITEMS_IDS = [
  { box: '50a0086d', box2: '351edfea', title: '48490469', text: '61efa9d6' },
  { box: '533ba2e0', box2: '6eccd126', title: '5ab9a4de', text: '747fa6cb' },
] as const;

export default function CityCards({ s, c }: SectionProps<CityCardsData>) {
  return (
    <Box id="7d8142f0" cls="adu-city-section adu-cities-coverage e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="1743ebc1" cls="adu-cities-coverage__head e-flex e-con-boxed e-con e-child" c={c}>
        <Text id="480d242a" cls="adu-city-badge elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="1da7b041" cls="adu-cities-coverage__title adu-title" d={s.title} c={c} />
        <Text id="2607f081" cls="adu-cities-coverage__sub" d={s.text} c={c} />
      </Box>
      <Box id="7cfae2ac" cls="e-con-full adu-cities-coverage__cards e-flex e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} cls="e-con-full adu-cities-region-card e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
              <Box id={id.box2} cls="e-con-full adu-cities-region-card__copy e-flex e-con e-child" c={c}>
                <Heading id={id.title} cls="adu-cities-region-card__title" d={item.title} c={c} />
                <Text id={id.text} cls="adu-cities-region-card__text" d={item.text} c={c} />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
