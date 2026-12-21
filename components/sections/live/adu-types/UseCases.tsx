// Elementor section 97a1a80 (attached, detached and pool house ADUs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { UseCasesData } from './types';

const ITEMS_IDS = [
  { box: 'd1199d2', box2: '0782d3b', title: 'cf71aee', text: 'a3b94e0' },
  { box: '5e9a264', box2: 'a2ac8a6', title: '93d5e9e', text: 'c83563b' },
] as const;

export default function UseCases({ s, c }: SectionProps<UseCasesData>) {
  return (
    <Box id="97a1a80" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="aba129d" c={c}>
        <Text id="4f98b6e" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        {s.text !== undefined && <Text id="c3009cb" cls="elementor-widget__width-auto elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.text} c={c} />}
        <Heading id="f6e8fe2" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="9e41204" cls="elementor-widget__width-inherit" d={s.text2} c={c} />
      </Box>
      <Box id="723504c" c={c}>
        <Box id="abbd805" c={c}>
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
        <Box id="cb86d5a" c={c}>
          <Box id="9ecd561" settings='{"background_background":"classic"}' c={c}>
            <Box id="36f365e" c={c}>
              <Heading id="f54ec62" d={s.title2} c={c} />
              <Text id="0798f78" d={s.text3} c={c} />
            </Box>
          </Box>
          <Box id="e8c28f3" settings='{"background_background":"classic"}' c={c}>
            {s.photo && <Image id="9baf2d5" d={s.photo} c={c} />}
            <Box id="501e6b2" c={c}>
              <Heading id="905da45" d={s.title3} c={c} />
              <Text id="d986d52" d={s.text4} c={c} />
            </Box>
          </Box>
          <Box id="a2609cf" settings='{"background_background":"classic"}' c={c}>
            {s.title4 && (
              <Box id="8c19ed0" settings='{"background_background":"classic"}' c={c}>
                <Heading id="7044212" d={s.title4} c={c} />
                {s.text5 !== undefined && <Text id="b53e529" d={s.text5} c={c} />}
              </Box>
            )}
            {s.title5 && (
              <Box id="e6b25a8" c={c}>
                <Heading id="125196a" d={s.title5} c={c} />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
