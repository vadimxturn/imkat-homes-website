// Elementor section f58d4bf (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AffordQuestionData } from './types';

const ITEMS_IDS = [
  { box: 'ebf2f22', card: '8d3325f' },
  { box: '20cd3a8', card: '6a724f8' },
  { box: '5ecad02', card: '71b1a28' },
  { box: '66daf69', card: '76c058c' },
] as const;

export default function AffordQuestion({ s, c }: SectionProps<AffordQuestionData>) {
  return (
    <Box id="f58d4bf" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' anchor="financing" c={c}>
      <Box id="efbda26" settings='{"background_background":"classic"}' c={c}>
        <Box id="e07e3bf" c={c}>
          <Heading id="43e2669" d={s.title} c={c} />
          <Text id="1fa4cb7" d={s.text} c={c} />
        </Box>
        <Image id="179e149" cls="elementor-absolute" settings='{"_position":"absolute"}' d={s.photo} c={c} />
      </Box>
      <Box id="1f02342" c={c}>
        <Text id="753ae6f" cls="elementor-widget__width-auto" d={s.text2} c={c} />
        <Heading id="869fe3d" cls="elementor-widget__width-inherit" d={s.title2} c={c} />
        <Text id="86f772e" cls="elementor-widget__width-inherit" d={s.text3} c={c} />
      </Box>
      <Box id="655ebcc" c={c}>
        <Box id="9a4a30f" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
              </Box>
            );
          })}
        </Box>
        <Box id="d1aa698" settings='{"background_background":"classic"}' c={c} />
      </Box>
    </Box>
  );
}
