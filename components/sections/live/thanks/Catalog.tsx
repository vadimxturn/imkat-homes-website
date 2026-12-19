// Elementor section 1d031eee (thank-you pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CatalogData } from './types';

const ITEMS_IDS = [
  { box: '2350ac73', photo: '2d7cace5', title: '375d0934', box2: '508139a9', text: '2c6d473b' },
  { box: '60a3628a', photo: '7f70170d', title: 'a52434', box2: '5ba15aaa', text: '5b451cf9' },
] as const;

export default function Catalog({ s, c }: SectionProps<CatalogData>) {
  return (
    <Box id="1d031eee" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      {s.items.map((item, i) => {
        const id = ITEMS_IDS[i]!;
        return (
          <Box key={id.box} id={id.box} c={c}>
            <Image id={id.photo} eager={1} d={item.photo} c={c} />
            <Heading id={id.title} d={item.title} c={c} />
            <Box id={id.box2} settings='{"background_background":"classic"}' to={item.link} c={c}>
              <Text id={id.text} d={item.text} c={c} />
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
