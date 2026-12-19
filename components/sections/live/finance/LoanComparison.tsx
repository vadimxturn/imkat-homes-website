// Elementor section 055bc3c (ADU financing). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LoanComparisonData } from './types';

const ITEMS_IDS = [
  { box: 'e07c9c4', title: '01b5330' },
  { box: '1e24a39', title: '23ebfc5' },
  { box: '55300b9', title: '7b61522' },
  { box: '6ca4bc1', title: 'b846d6b' },
  { box: '735ad27', title: '47b5ef1' },
  { box: '5477896', title: '2612b15' },
  { box: '157893c', title: '5436351' },
] as const;

const ITEMS_2_IDS = [
  { box: 'dbee614', list: '7d6ddf3' },
  { box: 'd06aaf5', list: '4fcf949' },
  { box: '740935b', list: 'db68c09' },
  { box: 'cd73edd', list: '12f30c4' },
  { box: 'ba84ff1', list: '7b570a1' },
] as const;

const ITEMS_3_IDS = [
  { box: '7fe4211', box2: '741352a', title: '069c55d', box3: '2f06016', list: 'd734922', box4: 'ade34aa', list2: 'a868588', box5: '3c69075', list3: '846fccc', box6: 'e762d04', list4: 'f5532ac', box7: '1f5f7f4', list5: 'fcfa455', box8: 'c7e90f6', title2: 'aa53b22' },
  { box: '73ba240', box2: 'd1ae121', title: '93d90e6', box3: 'eed1af5', list: '569df05', box4: '6b218fa', list2: '58fcfec', box5: 'bd7e811', list3: '606ce50', box6: 'e308b67', list4: '5ab06fb', box7: 'b4c5c81', list5: 'c977364', box8: '4968e26', title2: 'ecdd82d' },
  { box: '436d6a0', box2: '9e2522a', title: '319eb5d', box3: '866e345', list: '25682f2', box4: '704c71a', list2: 'ee43f77', box5: '8a02b42', list3: '4ab2ce5', box6: 'b3dacee', list4: '95f706d', box7: '534656e', list5: '6dc0515', box8: '370c441', title2: 'a6c985f' },
] as const;

export default function LoanComparison({ s, c }: SectionProps<LoanComparisonData>) {
  return (
    <Box id="055bc3c" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="f34f5fd" c={c}>
        <Text id="20f821c" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="3ffbebd" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
        <Heading id="e7715df" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />
        <Text id="8e59c0a" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="75d5ce6" cls="e-con-full table-scroll-wrap e-flex e-con e-child" c={c}>
        <Box id="3dad032" cls="e-con-full table-scroll-inner e-flex e-con e-child" c={c}>
          <Box id="8c96f15" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                </Box>
              );
            })}
          </Box>
          <Box id="00044c2" settings='{"background_background":"classic"}' c={c}>
            <Box id="32c370e" c={c}>
              <Image id="62d8aa2" d={s.photo} c={c} />
            </Box>
            {s.items2.map((item, i) => {
              const id = ITEMS_2_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <IconList id={id.list} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                </Box>
              );
            })}
            <Box id="4f47120" settings='{"background_background":"classic"}' c={c}>
              <Heading id="6d28c8e" d={s.title3} c={c} />
            </Box>
          </Box>
          {s.items3.map((item, i) => {
            const id = ITEMS_3_IDS[i]!;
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
                  <Heading id={id.title2} d={item.title2} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
