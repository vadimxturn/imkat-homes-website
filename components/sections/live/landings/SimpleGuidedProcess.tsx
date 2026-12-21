// Elementor section e6ce6ca (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SimpleGuidedProcessData } from './types';

const ITEMS_IDS = [
  { box: 'f947dab', box2: 'dbd9470', box3: '83c7074', box4: '6783787', eyebrow: 'e2befc0', title: '3714896', title2: 'eb4c9c7', text: '4c23a72', photo: '68f57d9' },
  { box: 'eda7dd9', box2: 'f729fee', box3: 'f8289bc', box4: 'c58cbf9', eyebrow: '99bae94', title: 'ce92532', title2: 'cc14113', text: '5e3972b', photo: 'ae7e567' },
  { box: '587c695', box2: '36d3cf8', box3: '35a0b4b', box4: '255c624', eyebrow: '24c10c6', title: 'd785bda', title2: 'acc0aab', text: '1fd168c', photo: 'bf8aa81' },
] as const;

export default function SimpleGuidedProcess({ s, c }: SectionProps<SimpleGuidedProcessData>) {
  return (
    <Box id="e6ce6ca" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' anchor="how-it-works" c={c}>
      <Box id="8680e0e" settings='{"background_background":"classic"}' c={c}>
        <Box id="17f214e" c={c}>
          <Text id="29d9277" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="81659b7" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="04932b5" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="a6a0d44" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                  <Box id={id.box3} c={c}>
                    <Box id={id.box4} settings='{"background_background":"classic"}' c={c}>
                      <Text id={id.eyebrow} d={item.eyebrow} c={c} />
                    </Box>
                    <Heading id={id.title} cls="elementor-hidden-mobile" d={item.title} c={c} />
                    <Heading id={id.title2} cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={item.title} c={c} />
                    <Text id={id.text} d={item.text} c={c} />
                  </Box>
                  <Image id={id.photo} d={item.photo} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box id="d79b40e" c={c}>
          <Heading id="9a1525e" d={s.title2} c={c} />
          <Button id="2a44f4c" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-initial" d={s.button} c={c} />
          <Box id="446f5be" c={c}>
            <Image id="44d4de5" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
            <Text id="953510e" cls="elementor-widget-mobile__width-initial" d={s.text2} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
