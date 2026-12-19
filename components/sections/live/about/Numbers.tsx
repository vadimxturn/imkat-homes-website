// Elementor section 1a7b5d14 (about us). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, HtmlBlock, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { NumbersData } from './types';

const ITEMS_IDS = [
  { box: '31ed5157', box2: '67c26a72', icon: '7a981af3', title: '57fee881', text: '1ae4f49d' },
  { box: '752eea7', box2: '7460d356', icon: '4b29475', title: '589241ce', text: '31bcbaa5' },
  { box: '20f5b036', box2: '7bee7a5', icon: '4444ce46', title: '6a10340f', text: '3237cebb' },
  { box: '19ff5254', box2: '4d65d365', icon: '2183d00c', title: '26ce6b70', text: '1d8999ed' },
] as const;

export default function Numbers({ s, c }: SectionProps<NumbersData>) {
  return (
    <Box id="1a7b5d14" cls="e-con-full imkat-why-split e-flex e-con e-parent" c={c}>
      <Box id="76733442" settings='{"background_background":"classic"}' c={c}>
        <Box id="6fc407c3" settings='{"background_background":"classic"}' c={c}>
          <Heading id="177c08d0" cls="elementor-widget__width-auto elementor-widget-mobile__width-auto" d={s.title} c={c} />
          <Text id="4f446ba8" cls="elementor-widget__width-auto elementor-widget-mobile__width-auto" d={s.text} c={c} />
          <Text id="320bee80" cls="elementor-widget__width-auto elementor-widget-mobile__width-auto" d={s.text2} c={c} />
        </Box>
      </Box>
      <Box id="1aacbe81" c={c}>
        <Box id="68024bf4" c={c}>
          <Heading id="36582a5e" d={s.title2} c={c} />
          <Heading id="427790f5" d={s.title3} c={c} />
        </Box>
        <Text id="163c5d97" d={s.text3} c={c} />
        <Box id="6d68a8c1" c={c}>
          <Box id="16d7c84c" settings='{"background_background":"classic"}' c={c}>
            <Box id="7ed4a4fa" c={c}>
              <Icon id="3990ce07" cls="elementor-view-default" d={s.icon} c={c} />
              <Heading id="431736e8" d={s.title4} c={c} />
              <Text id="1b3336db" d={s.text4} c={c} />
            </Box>
            <Text id="c494c4" d={s.text5} c={c} />
          </Box>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} c={c}>
                  <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
              </Box>
            );
          })}
          <HtmlBlock id="47af761" d={s.html} c={c} />
        </Box>
        <Button id="18b9838a" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
