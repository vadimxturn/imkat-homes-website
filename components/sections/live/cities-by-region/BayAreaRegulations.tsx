// Elementor section 7e59261 (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BayAreaRegulationsData } from './types';

const ITEMS_IDS = [
  { box: '233bc76', card: '1afe524' },
  { box: 'c62ce9f', card: 'd7f497a' },
  { box: '121f181', card: '8333192' },
  { box: '672c2ae', card: '8a570d8' },
  { box: '9a87d2e', card: '517c228' },
  { box: '47a85ff', card: '32d1c9d' },
] as const;

export default function BayAreaRegulations({ s, c }: SectionProps<BayAreaRegulationsData>) {
  return (
    <Box id="7e59261" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="3049d25" c={c}>
        <Text id="a34527d" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="9cb533d" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="091bee6" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="797f92a" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
