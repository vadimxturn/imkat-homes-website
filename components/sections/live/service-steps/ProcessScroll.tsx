// Elementor section 77f12ea (ADU design, engineering, permits and pre-construction). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ProcessScrollData } from './types';

const ITEMS_IDS = [
  { box: 'e1d1e2c', box2: '31df599', box3: '295381f', box4: '9091f51', title: 'c763acf', text: 'c8d6eb3', box5: '3afd8a6', text2: '236469a' },
  { box: '57a01a9', box2: '63355c2', box3: 'c3862fe', box4: 'a812aa1', title: '7927d82', text: 'd6ea6c0', box5: 'e314ce9', text2: '29a5ae3' },
  { box: '29b077c', box2: '6b8dccd', box3: 'a82281d', box4: '07af8d8', title: '8e43364', text: 'fb8d12e', box5: 'a39ea3a', text2: 'eb5a436' },
  { box: '89c80b8', box2: '5f539c0', box3: 'f0728fa', box4: 'd71528f', title: '0036104', text: '9c22929', box5: 'e7c4c6f', text2: '7060101' },
  { box: '01e5a72', box2: '06de86e', box3: '0e7b161', box4: '3eeba06', title: '522914c', text: 'd4bf597', box5: 'a869365', text2: 'b4b54f9' },
  { box: 'd24bdb9', box2: 'cec63f5', box3: 'b47cb75', box4: '725cfa1', title: '905d30a', text: 'db932a7', box5: '2a2296c', text2: 'ed89b63' },
] as const;

export default function ProcessScroll({ s, c }: SectionProps<ProcessScrollData>) {
  return (
    <Box id="77f12ea" cls="e-con-full mdw-horizontal-scroll elementor-hidden-mobile elementor-hidden-tablet e-flex e-con e-parent" c={c}>
      <Box id="a39b706" c={c}>
        <HtmlBlock id="658bb76" d={s.html} c={c} />
        <Box id="edeeee5" c={c}>
          <Box id="b2e5467" c={c}>
            <Box id="0a701ca" settings='{"background_background":"classic"}' c={c}>
              <Box id="f00a609" settings='{"background_background":"classic"}' c={c}>
                <Heading id="a4a03eb" d={s.title} c={c} />
                <Text id="44fb3e2" d={s.text} c={c} />
                <Box id="9b350af" settings='{"background_background":"classic","position":"absolute"}' c={c}>
                  <Text id="1b028f8" d={s.text2} c={c} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box3} settings='{"background_background":"classic"}' c={c}>
                  <Box id={id.box4} settings='{"background_background":"classic"}' c={c}>
                    <Heading id={id.title} d={item.title} c={c} />
                    <Text id={id.text} d={item.text} c={c} />
                    <Box id={id.box5} settings='{"background_background":"classic","position":"absolute"}' c={c}>
                      <Text id={id.text2} d={item.text2} c={c} />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
