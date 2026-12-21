// Elementor section a3f6f66 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { YoullLearnFreeData } from './types';

const ITEMS_IDS = [
  { box: '2675362', card: '3a6aa87' },
  { box: 'c210afb', card: '4670057' },
  { box: '310e116', card: '9e8283d' },
  { box: 'dcb956e', card: '2f4e26d' },
  { box: '5f5fff5', card: 'f0709d0' },
  { box: 'c07c50d', card: '13a27c4' },
] as const;

export default function YoullLearnFree({ s, c }: SectionProps<YoullLearnFreeData>) {
  return (
    <Box id="a3f6f66" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="4d21692" c={c}>
        <Text id="971096f" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="e454547" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="11670cc" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="216d7ba" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
            </Box>
          );
        })}
      </Box>
      <Box id="1552710" settings='{"background_background":"classic"}' c={c}>
        <Box id="d6d68fd" c={c}>
          <Heading id="99c09ac" cls="elementor-widget__width-inherit" d={s.title2} c={c} />
          <Text id="632371a" cls="elementor-widget__width-inherit" d={s.text2} c={c} />
        </Box>
        <Button id="478e0b1" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
        <Box id="32946a4" c={c}>
          <Image id="c554b5e" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
          <Text id="388db93" cls="elementor-widget-mobile__width-initial" d={s.text3} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
