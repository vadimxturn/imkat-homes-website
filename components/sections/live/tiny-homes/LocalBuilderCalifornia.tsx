// Elementor section d6cbd09 (tiny homes). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LocalBuilderCaliforniaData } from './types';

const ITEMS_IDS = [
  { box: 'd2409f8', card: 'ce6236d' },
  { box: 'fae791c', card: '6a31f4b' },
  { box: 'c3d2aca', card: '7721a7b' },
  { box: 'ed3e90b', card: '842dcc3' },
  { box: 'b43b2fb', card: 'de8387d' },
  { box: 'f39c953', card: 'f11c35b' },
] as const;

export default function LocalBuilderCalifornia({ s, c }: SectionProps<LocalBuilderCaliforniaData>) {
  return (
    <Box id="d6cbd09" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="4a8aa06" settings='{"background_background":"classic"}' c={c}>
        <Box id="2a4185e" c={c}>
          <Text id="d55083a" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="aab65aa" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="6469d03" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="7219ef7" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
              </Box>
            );
          })}
        </Box>
        <Box id="68dd2fc" settings='{"background_background":"classic"}' c={c}>
          <Box id="660fd31" c={c}>
            <Heading id="362aca7" cls="elementor-widget__width-inherit" d={s.title2} c={c} />
          </Box>
          <Button id="929be67" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-auto" d={s.button} c={c} />
          <Box id="b650b77" c={c}>
            <Image id="412ce8c" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
            <Text id="c8aae07" cls="elementor-widget-mobile__width-initial" d={s.text2} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
