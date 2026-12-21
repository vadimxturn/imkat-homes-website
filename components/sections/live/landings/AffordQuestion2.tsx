// Elementor section cc91538 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AffordQuestion2Data } from './types';

const ITEMS_IDS = [
  { box: 'b4f74dc', card: '760bdad' },
  { box: '0f8ab66', card: '19815f2' },
  { box: 'f513f1c', card: 'd92d7c4' },
  { box: '40db624', card: '9fd1a2c' },
] as const;

export default function AffordQuestion2({ s, c }: SectionProps<AffordQuestion2Data>) {
  return (
    <Box id="cc91538" cls="e-con-full e-flex e-con e-parent" anchor="financing" c={c}>
      <Box id="954c1ef" settings='{"background_background":"classic"}' c={c}>
        <Box id="47070f1" c={c}>
          <Heading id="b0a528c" d={s.title} c={c} />
          <Text id="d3dc0db" d={s.text} c={c} />
        </Box>
        <Image id="9e81efe" cls="elementor-absolute" settings='{"_position":"absolute"}' d={s.photo} c={c} />
      </Box>
      <Box id="f03eda4" c={c}>
        <Text id="74c4fe9" cls="elementor-widget__width-auto" d={s.text2} c={c} />
        <Heading id="efeb98d" cls="elementor-widget__width-inherit" d={s.title2} c={c} />
        <Text id="9d19700" cls="elementor-widget__width-inherit" d={s.text3} c={c} />
      </Box>
      <Box id="9ccd1b1" c={c}>
        <Box id="6152504" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
              </Box>
            );
          })}
        </Box>
        <Box id="7d78fa3" settings='{"background_background":"classic"}' c={c} />
      </Box>
    </Box>
  );
}
