// Elementor section 4c92af6c (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeresCouldWinData } from './types';

const ITEMS_IDS = [
  { box: '28607dc0', card: '437c54c4' },
  { box: '1278fbe8', card: '5a0dac02' },
  { box: '6df9f2b4', card: '2f6a1b52' },
  { box: '6144b5bd', card: '2e5b68f8' },
] as const;

export default function HeresCouldWin({ s, c }: SectionProps<HeresCouldWinData>) {
  return (
    <Box id="4c92af6c" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="19764370" c={c}>
        <Image id="6c54e631" eager={1} d={s.photo} c={c} />
        <Box id="7ab36274" c={c}>
          <Heading id="cfa0d63" d={s.title} c={c} />
          <Text id="5dec9ef9" cls="elementor-widget__width-initial" d={s.text} c={c} />
        </Box>
        <Box id="7e3ce01e" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <IconBox id={id.card} cls="elementor-widget-tablet__width-initial elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
              </Box>
            );
          })}
        </Box>
        <IconBox id="545b11a4" cls="elementor-position-inline-end elementor-mobile-position-inline-end elementor-view-default" d={s.card} c={c} />
      </Box>
    </Box>
  );
}
