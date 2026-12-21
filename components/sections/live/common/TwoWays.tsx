// Elementor section 39a6b9a (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { TwoWaysData } from './types';

const ITEMS_IDS = [
  { box: 'aa2dfec', card: '7ad5ad8' },
  { box: '7001fce', card: '334e90c' },
  { box: '328dd87', card: '26337b3' },
] as const;

export default function TwoWays({ s, c }: SectionProps<TwoWaysData>) {
  return (
    <Box id="39a6b9a" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="ecfe4e5" settings='{"background_background":"classic"}' c={c}>
        <Box id="86a41e4" c={c}>
          <Text id="870e570" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="e2575c6" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        </Box>
        <Image id="30605ef" eager={1} d={s.photo} c={c} />
        <Box id="58b1705" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items?.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
