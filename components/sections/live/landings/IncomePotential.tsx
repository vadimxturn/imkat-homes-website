// Elementor section a6d901d (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, IconList, Image, OffCanvas, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { IncomePotentialData } from './types';

const TEXTS_IDS = [
  { eyebrow: 'd5ce02e' },
  { eyebrow: '1f43458' },
  { eyebrow: '90521eb' },
  { eyebrow: 'd7fd94b' },
  { eyebrow: '6d04565' },
] as const;

const ITEMS_IDS = [
  { box: '22fdf45', eyebrow: 'c340d6c' },
  { box: 'aabfd5f', eyebrow: '9efe07e' },
  { box: 'fed06f9', eyebrow: '045116c' },
  { box: '9b5508c', eyebrow: '13db591' },
  { box: 'dc59dca', eyebrow: '2bd1c9c' },
] as const;

export default function IncomePotential({ s, c }: SectionProps<IncomePotentialData>) {
  return (
    <Box id="a6d901d" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' c={c}>
      <Box id="4bf60b7" c={c}>
        <Image id="aadf648" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
        <Box id="0a1ff9d" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" c={c}>
          {s.texts.map((item, i) => {
            const id = TEXTS_IDS[i]!;
            return (
              <Text key={id.eyebrow} id={id.eyebrow} d={item.eyebrow} c={c} />
            );
          })}
        </Box>
        <Button id="b34a021" cls="elementor-hidden-tablet elementor-hidden-mobile" d={s.button} c={c} />
        <Button id="f7c5ca5" cls="elementor-tablet-align-right elementor-hidden-widescreen elementor-hidden-desktop elementor-widget-mobile__width-initial" d={s.button2} c={c} />
      </Box>
      <OffCanvas id="f555b16" cls="elementor-widget elementor-widget-off-canvas" d={s.panel} c={c}>
        <Box id="acb9f75" c={c}>
          <Box id="22ef3af" c={c}>
            <Image id="d63452b" d={s.photo2} c={c} />
            <Button id="1e9fd7d" cls="elementor-tablet-align-right elementor-hidden-widescreen elementor-hidden-desktop" d={s.button3} c={c} />
          </Box>
          <Box id="14144bb" cls="e-flex e-con-boxed e-con e-child" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <Text id={id.eyebrow} d={item.eyebrow} c={c} />
                </Box>
              );
            })}
          </Box>
          <Box id="9af1ded" cls="e-flex e-con-boxed e-con e-child" c={c}>
            <Box id="eacec6b" c={c}>
              <Text id="8dedd3f" d={s.eyebrow} c={c} />
              <Box id="a593198" c={c}>
                <IconList id="f9aeeba" cls="elementor-tablet-align-start elementor-widget-mobile__width-initial elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
                <Button id="75dfca5" cls="elementor-tablet-align-right" d={s.button4} c={c} />
              </Box>
            </Box>
          </Box>
        </Box>
      </OffCanvas>
    </Box>
  );
}
