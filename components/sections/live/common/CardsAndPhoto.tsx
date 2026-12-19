// Elementor section c57b103 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CardsAndPhotoData } from './types';

const ITEMS_IDS = [
  { box: 'cf8948d', card: '4a5fb7e' },
  { box: 'd424b4a', card: 'a1155c7' },
  { box: '9f103bd', card: 'f8e6a58' },
  { box: '31c56aa', card: '2427f3d' },
  { box: '81f5512', card: 'ae88ce1' },
  { box: 'a190871', card: '0129041' },
  { box: 'b593e84', card: '4748741' },
  { box: '8257245', card: 'b149b3b' },
] as const;

export default function CardsAndPhoto({ s, c }: SectionProps<CardsAndPhotoData>) {
  return (
    <Box id="c57b103" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="925765d" settings='{"background_background":"classic"}' c={c}>
        <Box id="e845137" c={c}>
          <Text id="89d877e" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="3dc736b" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
          {s.title2 && <Heading id="5f8e86b" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />}
          <Text id="d28df4c" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="7355bf3" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items?.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
              </Box>
            );
          })}
        </Box>
        {s.card && (
          <Box id="29e0598" cls="e-grid e-con-full e-con e-child" c={c}>
            <Box id="d9bd182" c={c}>
              <IconBox id="c0d4901" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card} c={c} />
            </Box>
            {s.card2 && (
              <Box id="f6a74de" c={c}>
                <IconBox id="bea3caf" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card2} c={c} />
              </Box>
            )}
          </Box>
        )}
        <Box id="8e637e0" settings='{"background_background":"classic"}' c={c}>
          {s.title3 && (
            <Box id="edd8366" c={c}>
              <Heading id="c8102b5" cls="elementor-widget__width-initial" d={s.title3} c={c} />
            </Box>
          )}
          {s.button && <Button id="4676a4c" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-auto" d={s.button} c={c} />}
          <Box id="392a496" c={c}>
            <Image id="afd973a" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
            <Text id="e3d418e" cls="elementor-widget-mobile__width-initial" d={s.text2} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
