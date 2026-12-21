// Elementor section f10cb69 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, IconList, Image, OffCanvas, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { IncomePotential2Data } from './types';

const TEXTS_IDS = [
  { eyebrow: '572a507' },
  { eyebrow: '3d781f7' },
  { eyebrow: '98ec45e' },
  { eyebrow: '1dd7597' },
  { eyebrow: '96f2982' },
] as const;

const ITEMS_IDS = [
  { box: '827415b', eyebrow: '4b069e4' },
  { box: '63e0a15', eyebrow: '2331f01' },
  { box: '3f8612f', eyebrow: '906e791' },
  { box: 'fa8848a', eyebrow: 'd9e8936' },
  { box: 'eab3a99', eyebrow: '6b213ab' },
] as const;

export default function IncomePotential2({ s, c }: SectionProps<IncomePotential2Data>) {
  return (
    <Box id="f10cb69" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="ac1d1d9" c={c}>
        <Image id="b9fd9fc" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
        <Box id="d4eab58" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" c={c}>
          {s.texts.map((item, i) => {
            const id = TEXTS_IDS[i]!;
            return (
              <Text key={id.eyebrow} id={id.eyebrow} d={item.eyebrow} c={c} />
            );
          })}
        </Box>
        <Button id="e215f8d" cls="elementor-hidden-tablet elementor-hidden-mobile" d={s.button} c={c} />
        <Button id="709a300" cls="elementor-tablet-align-right elementor-hidden-widescreen elementor-hidden-desktop elementor-widget-mobile__width-initial" d={s.button2} c={c} />
      </Box>
      <OffCanvas id="3f27715" cls="elementor-widget elementor-widget-off-canvas" d={s.panel} c={c}>
        <Box id="7753b27" c={c}>
          <Box id="5808362" c={c}>
            <Image id="0ab2ea4" d={s.photo2} c={c} />
            <Button id="b5a08dc" cls="elementor-tablet-align-right elementor-hidden-widescreen elementor-hidden-desktop" d={s.button3} c={c} />
          </Box>
          <Box id="ec8420a" cls="e-flex e-con-boxed e-con e-child" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <Text id={id.eyebrow} d={item.eyebrow} c={c} />
                </Box>
              );
            })}
          </Box>
          <Box id="c907329" cls="e-flex e-con-boxed e-con e-child" c={c}>
            <Box id="44ef07c" c={c}>
              <Text id="ccfcc28" d={s.eyebrow} c={c} />
              <Box id="4940ab8" c={c}>
                <IconList id="a494564" cls="elementor-tablet-align-start elementor-widget-mobile__width-initial elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
                <Button id="c641d65" cls="elementor-tablet-align-right" d={s.button4} c={c} />
              </Box>
            </Box>
          </Box>
        </Box>
      </OffCanvas>
    </Box>
  );
}
