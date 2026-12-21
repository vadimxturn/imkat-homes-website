// Elementor section 816c9c5 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Calculator, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { MuchCanEarnData } from './types';

const ITEMS_IDS = [
  { box: '26561cb', title: '05d5382', box2: 'ce50196', title2: '9d6bb4b', text: '0bd796f' },
  { box: '33ec972', title: '6e10660', box2: '78969c4', title2: '29ddbe7', text: '026599d' },
  { box: 'a112ebe', title: '3422d59', box2: '190ee31', title2: '14fba07', text: '844c831' },
] as const;

export default function MuchCanEarn({ s, c }: SectionProps<MuchCanEarnData>) {
  return (
    <Box id="816c9c5" cls="e-con-full e-flex e-con e-parent" anchor="income-potential" c={c}>
      <Box id="ab99062" c={c}>
        <Text id="cc1ee94" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="6b75c01" cls="elementor-widget__width-inherit elementor-widget-mobile__width-inherit" d={s.title} c={c} />
        <Text id="551281e" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="6aabd79" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
              <Heading id={id.title} d={item.title} c={c} />
              <Box id={id.box2} c={c}>
                <Heading id={id.title2} d={item.title2} c={c} />
                <Text id={id.text} d={item.text} c={c} />
              </Box>
            </Box>
          );
        })}
      </Box>
      <Box id="1ab86a4" c={c}>
        <Heading id="2a8168b" cls="elementor-hidden-tablet elementor-hidden-mobile" d={s.title2} c={c} />
        <Heading id="76ebcdc" cls="elementor-hidden-widescreen elementor-hidden-desktop" d={s.title3} c={c} />
      </Box>
      <Box id="2afff23" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <Text id="0cda83c" d={s.text2} c={c} />
        <Image id="26d42f1" cls="float-image" d={s.photo} c={c} />
      </Box>
      <Calculator id="b275e59" anchor="adu-cost" d={s.calculator} c={c} />
    </Box>
  );
}
