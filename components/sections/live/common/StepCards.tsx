// Elementor section 19136b9 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { StepCardsData } from './types';

const ITEMS_IDS = [
  { box: '6418865', photo: '36cc65a', box2: 'a1bbd51', title: 'a8e9ba3', text: '67da37d' },
  { box: 'e63cd74', photo: 'b5007c7', box2: '65ee4c6', title: '82b00aa', text: '2637398' },
] as const;

const ITEMS_2_IDS = [
  { box: '136fea7', photo: 'e891d1e', box2: 'a57758b', title: 'd3d4cf3', text: '5358324' },
  { box: 'fbcf386', photo: 'b36c53a', box2: 'd4505f3', title: '2e6e3e9', text: '22f0a5b' },
] as const;

const ITEMS_3_IDS = [
  { box: '714b8c8', photo: '0eb8242', box2: 'b3954f9', title: '799db58', text: '449f331' },
  { box: 'c64253f', photo: '0035e10', box2: '852cd48', title: '7762e3e', text: '35b9558' },
] as const;

const ITEMS_4_IDS = [
  { box: '81b8feb', photo: 'e76e86c', box2: 'f293032', title: '1f0c9e1', text: 'c062dc5' },
  { box: '9402229', photo: '608e9e6', box2: '9d11b8d', title: '799b4f0', text: '42e5254' },
] as const;

export default function StepCards({ s, c }: SectionProps<StepCardsData>) {
  return (
    <Box id="19136b9" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="09e2f61" c={c}>
        <Text id="f4ca279" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="3c13ad8" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="da0a022" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="f899b2c" c={c}>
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
        {s.items2.map((item, i) => {
          const id = ITEMS_2_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} cls="e-con-full elementor-hidden-tablet e-flex e-con e-child" c={c}>
              <Image id={id.photo} eager={i < 1 ? 1 : 0} d={item.photo} c={c} />
              <Box id={id.box2} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Text id={id.text} d={item.text} c={c} />
              </Box>
            </Box>
          );
        })}
      </Box>
      {s.items3 && (
        <Box id="828263b" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-mobile e-flex e-con e-child" c={c}>
          {s.items3.map((item, i) => {
            const id = ITEMS_3_IDS[i]!;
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
      )}
      {s.items4 && (
        <Box id="54504ae" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-mobile e-flex e-con e-child" c={c}>
          {s.items4.map((item, i) => {
            const id = ITEMS_4_IDS[i]!;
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
      )}
    </Box>
  );
}
