// Elementor section ee25262 (ADUs for retirement). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CarePartnerData } from './types';

const ITEMS_IDS = [
  { box: '95c672c', box2: '60db2c3', title: '85b4001', text: '5747396' },
  { box: '40d6431', box2: '2517203', title: '08086ad', text: 'e5c08d9' },
  { box: 'd045746', box2: '3596f58', title: '883c88d', text: '0654bf7' },
] as const;

export default function CarePartner({ s, c }: SectionProps<CarePartnerData>) {
  return (
    <Box id="ee25262" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="c076380" c={c}>
        <Text id="50ef28f" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="0f5c8d3" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="b26d29d" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="2df3fd2" c={c}>
        <Box id="4ac3cfa" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box2} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box id="1f80c64" c={c}>
          <Box id="2060907" settings='{"background_background":"classic"}' c={c}>
            <Box id="c75bebf" c={c}>
              <Heading id="3dc369b" d={s.title2} c={c} />
              <Text id="c110107" d={s.text2} c={c} />
            </Box>
            <Image id="24d3edb" d={s.photo} c={c} />
          </Box>
          <Box id="147469f" settings='{"background_background":"classic"}' c={c} />
        </Box>
        <Box id="445b48c" c={c}>
          <Box id="fc86570" settings='{"background_background":"classic"}' c={c}>
            <Box id="9721a85" c={c}>
              <Heading id="9f0bede" d={s.title3} c={c} />
              <Text id="d9df51a" d={s.text3} c={c} />
            </Box>
          </Box>
          <Box id="b07647e" settings='{"background_background":"classic"}' c={c}>
            <Box id="e6348f1" c={c}>
              <Heading id="abdc3df" d={s.title4} c={c} />
              <Text id="042bee9" d={s.text4} c={c} />
            </Box>
            <Image id="f49af4e" d={s.photo2} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
