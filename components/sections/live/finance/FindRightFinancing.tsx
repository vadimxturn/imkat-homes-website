// Elementor section 3f27220 (ADU financing). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FindRightFinancingData } from './types';

const ITEMS_IDS = [
  { box: '8cd2d0a', box2: 'c448ac1', card: '5d0699f', box3: 'c2f8b6c', eyebrow: '75e1e9b', list: 'ba5a1e9' },
  { box: 'a469df3', box2: 'eb47e1f', card: '91356fb', box3: '4afe786', eyebrow: 'f809824', list: 'e2d8b8a' },
] as const;

const ITEMS_2_IDS = [
  { box: '7d797ec', box2: '7006298', card: 'cdbf678', box3: '9d13524', list: '9a3487f' },
  { box: '8e6cbab', box2: '8b50bd8', card: '14d9a02', box3: 'efee40e', list: 'b18a3a9' },
  { box: 'f6afcf8', box2: 'b173b58', card: 'c311730', box3: '59d1768', list: '3cd8e10' },
] as const;

const ITEMS_3_IDS = [
  { box: '7b8c081', box2: '0919ed0', card: 'baa2ab9', box3: '48f727f', list: '4c91897' },
  { box: 'f09cf3e', box2: 'bc44f20', card: '033ada9', box3: '5f40cfc', list: '5ed83a0' },
  { box: '387f8c7', box2: '5045466', card: 'fc25692', box3: 'fe8ad2a', list: '80afe50' },
] as const;

export default function FindRightFinancing({ s, c }: SectionProps<FindRightFinancingData>) {
  return (
    <Box id="3f27220" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="f5f91d4" c={c}>
        <Text id="549c393" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="8a32825" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
        <Heading id="ab73d13" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />
        <Text id="da3b560" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="b9e156d" c={c}>
        <Box id="abecfb5" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} c={c}>
                  <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
                  <Box id={id.box3} c={c}>
                    <Text id={id.eyebrow} d={item.eyebrow} c={c} />
                    <IconList id={id.list} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box id="cd52ecf" c={c}>
          {s.items2.map((item, i) => {
            const id = ITEMS_2_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} c={c}>
                  <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
                  <Box id={id.box3} c={c}>
                    <IconList id={id.list} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box id="1286b9a" settings='{"background_background":"classic"}' c={c}>
          <Box id="df18245" c={c}>
            <IconBox id="f62f172" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default" d={s.card} c={c} />
          </Box>
        </Box>
        <Box id="f365a37" c={c}>
          {s.items3.map((item, i) => {
            const id = ITEMS_3_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} c={c}>
                  <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
                  <Box id={id.box3} c={c}>
                    <IconList id={id.list} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
