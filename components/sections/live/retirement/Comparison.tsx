// Elementor section 0a2d1d5 (ADUs for retirement). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ComparisonData } from './types';

const ITEMS_IDS = [
  { box: 'c7039b6', title: 'c29443f' },
  { box: 'd1808fa', title: '217e046' },
  { box: '3099c98', title: 'a2fac16' },
  { box: 'a5c8986', title: '0daa3a1' },
  { box: 'bd8e5a2', title: '0645bf6' },
  { box: 'f03c4c9', title: '93f34cc' },
  { box: '915b8fe', title: '37ba5e6' },
  { box: '49c4478', title: '18bebd5' },
  { box: 'c1f4467', title: '7e68b2b' },
  { box: '6174bc5', title: '236fd2e' },
  { box: '0ecf552', title: '8bb29c7' },
] as const;

const ITEMS_2_IDS = [
  { box: '2e8a620', box2: '625608b', title: '1854eea', box3: 'bab8db8', list: '46e0c1c', box4: 'd661445', list2: 'cfc35ab', box5: '0c184c2', list3: '6f38e95', box6: 'ac27779', list4: 'ce6b341', box7: '4c8d185', list5: 'a1dbe64', box8: '83eaa94', list6: 'dfce47d', box9: 'b0bcc6d', list7: 'dde38ad', box10: 'd39c3eb', list8: 'f9aa62f', box11: '50dc4c7', list9: 'ebf7825', box12: 'e0c3be6', list10: 'e43c567' },
  { box: '49df7d7', box2: 'e40152a', title: '155dd17', box3: '92c5d6c', list: 'f5e1ece', box4: '7d7d923', list2: '4a339b8', box5: '5e34dad', list3: '81c1292', box6: '7b065b4', list4: 'a572a6b', box7: '8ad28b3', list5: 'ed2ba4d', box8: '115d119', list6: '06a125a', box9: 'e5fb7e5', list7: '2ca6dec', box10: '371fea6', list8: '5cde149', box11: '7928938', list9: 'c43c742', box12: '78e9542', list10: '983e569' },
  { box: '49c6dbc', box2: '1ecfb1a', title: '2b0df4f', box3: '71eb188', list: 'a08757f', box4: 'e0e0246', list2: 'f432a56', box5: 'a855bd7', list3: 'e395837', box6: 'fbd39f6', list4: '4c7e92a', box7: '2dbb413', list5: 'b9ee83b', box8: '410b295', list6: '4de9452', box9: '05583ad', list7: 'b481cd7', box10: '1684618', list8: '3cecf69', box11: '0374d6c', list9: 'f9487d4', box12: '6c10d4c', list10: '461a3fa' },
] as const;

const ITEMS_3_IDS = [
  { box: '80f4bcc', list: 'd618664' },
  { box: 'd082f70', list: 'd2c5c5a' },
  { box: '40ba768', list: 'fe3326d' },
  { box: '7b66fb8', list: '1f9f113' },
  { box: '829331c', list: 'b9e5f84' },
  { box: 'd87fc64', list: '7f7ba7e' },
  { box: 'c69046e', list: '0163a21' },
  { box: '29229cf', list: '213dfeb' },
  { box: '0a89909', list: 'cfd22b4' },
  { box: '72af741', list: '6c0cef5' },
] as const;

export default function Comparison({ s, c }: SectionProps<ComparisonData>) {
  return (
    <Box id="0a2d1d5" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="41b3987" c={c}>
        <Text id="0e0d712" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="6950064" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="3a13bd3" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="9c7eead" cls="e-con-full table-scroll-wrap e-flex e-con e-child" c={c}>
        <Box id="8bdba25" cls="e-con-full table-scroll-inner e-flex e-con e-child" c={c}>
          <Box id="fc7df9d" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                </Box>
              );
            })}
          </Box>
          {s.items2.map((item, i) => {
            const id = ITEMS_2_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                </Box>
                <Box id={id.box3} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                </Box>
                <Box id={id.box4} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list2} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list2} c={c} />
                </Box>
                <Box id={id.box5} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list3} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list3} c={c} />
                </Box>
                <Box id={id.box6} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list4} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list4} c={c} />
                </Box>
                <Box id={id.box7} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list5} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list5} c={c} />
                </Box>
                <Box id={id.box8} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list6} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list6} c={c} />
                </Box>
                <Box id={id.box9} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list7} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list7} c={c} />
                </Box>
                <Box id={id.box10} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list8} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list8} c={c} />
                </Box>
                <Box id={id.box11} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list9} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list9} c={c} />
                </Box>
                <Box id={id.box12} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list10} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list10} c={c} />
                </Box>
              </Box>
            );
          })}
          <Box id="5a6bd7f" settings='{"background_background":"classic"}' c={c}>
            <Box id="95ec17f" c={c}>
              <Image id="749ee37" d={s.photo} c={c} />
            </Box>
            {s.items3.map((item, i) => {
              const id = ITEMS_3_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <IconList id={id.list} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
