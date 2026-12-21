// Elementor section a317c85 (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BuildBayAreaData } from './types';

const ITEMS_IDS = [
  { box: '08e3eb7', box2: '180dbc3', title: '5022673', text: '1e87493' },
  { box: '67a99d1', box2: 'a1c58ed', title: '871edfc', text: '47d1222' },
] as const;

const ITEMS_2_IDS = [
  { box: 'd70592c', box2: '66d2b68', title: '3c2f271', text: '13b781d' },
  { box: '51abefa', box2: 'dbc03e8', title: 'f6e6de7', text: 'db27003' },
] as const;

export default function BuildBayArea({ s, c }: SectionProps<BuildBayAreaData>) {
  return (
    <Box id="a317c85" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="1e86714" c={c}>
        <Text id="d3f3a1c" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="67671b0" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="9df578d" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="ec6000e" c={c}>
        <Box id="bd4cd4d" settings='{"background_background":"classic"}' c={c}>
          <Heading id="5acd9cf" d={s.title2} c={c} />
          <Text id="291696f" cls="elementor-hidden-mobile" d={s.text2} c={c} />
          <Text id="44c60ef" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.text2} c={c} />
        </Box>
        <Box id="9525fc2" c={c}>
          <Box id="cc7c40c" settings='{"background_background":"classic"}' c={c}>
            <Box id="3cdbdce" c={c}>
              <Heading id="06a4b70" d={s.title3} c={c} />
              <Text id="3ae1a58" d={s.text3} c={c} />
            </Box>
            <Image id="aaf5146" cls="elementor-hidden-mobile" eager={1} d={s.photo} c={c} />
            <Image id="22c70ba" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" eager={1} d={s.photo2} c={c} />
          </Box>
          <Box id="a9ba314" settings='{"background_background":"classic"}' c={c}>
            <Box id="9910b4a" c={c}>
              <Heading id="0aebb45" d={s.title4} c={c} />
              <Text id="22feb04" d={s.text4} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="30a5138" c={c}>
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
        <Box id="9dd6b25" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Box id="42f7b37" c={c}>
            <Heading id="6eef349" d={s.title5} c={c} />
            <Text id="70cb189" d={s.text5} c={c} />
          </Box>
        </Box>
        <Box id="8fbbc8e" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Box id="6ec6d5d" c={c}>
            <Heading id="51398aa" d={s.title6} c={c} />
            <Text id="d926add" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.text6} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="e44d991" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
        {s.items2.map((item, i) => {
          const id = ITEMS_2_IDS[i]!;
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
    </Box>
  );
}
