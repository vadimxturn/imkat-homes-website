// Elementor section 7db17e7 (pre-approved and pre-planned ADUs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FromPlanToBuildData } from './types';

const ITEMS_IDS = [
  { box: '7df2d50', photo: '6208995', box2: '49db3b8', title: '47ae773', text: '34566cf' },
  { box: 'd716c1d', photo: '6dd32b8', box2: '840c9da', title: '487bb98', text: '7d3dfb6' },
] as const;

const ITEMS_2_IDS = [
  { box: '8960a3d', photo: '7b1a625', box2: '52c1db2', title: 'a8047bd', text: 'e9d236b' },
  { box: '6cc78d6', photo: 'a991c9c', box2: '679642a', title: '7dc8a68', text: '3fd1b9b' },
] as const;

export default function FromPlanToBuild({ s, c }: SectionProps<FromPlanToBuildData>) {
  return (
    <Box id="7db17e7" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="94c025c" c={c}>
        <Text id="a211255" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="febe2c6" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="6b5c445" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="69858ad" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Image id={id.photo} eager={1} d={item.photo} c={c} />
              <Box id={id.box2} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Text id={id.text} d={item.text} c={c} />
              </Box>
            </Box>
          );
        })}
        <Box id="9bb5b73" cls="e-con-full elementor-hidden-tablet e-flex e-con e-child" c={c}>
          <Image id="fc58f7c" eager={1} d={s.photo} c={c} />
          <Heading id="f1b7e26" d={s.title2} c={c} />
          <Box id="1fb4067" c={c}>
            <Text id="65dde91" d={s.text2} c={c} />
          </Box>
        </Box>
        <Box id="9b78463" cls="e-con-full elementor-hidden-tablet e-flex e-con e-child" c={c}>
          <Image id="aa4c4fe" eager={1} d={s.photo2} c={c} />
          <Box id="907f210" c={c}>
            <Heading id="9dc2785" d={s.title3} c={c} />
            <Text id="4a053e1" d={s.text3} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="3f6f8fb" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-mobile e-flex e-con e-child" c={c}>
        {s.items2.map((item, i) => {
          const id = ITEMS_2_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Image id={id.photo} d={item.photo} c={c} />
              <Box id={id.box2} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Text id={id.text} d={item.text} c={c} />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
