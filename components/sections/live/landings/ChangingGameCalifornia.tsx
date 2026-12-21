// Elementor section 385968c (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ChangingGameCaliforniaData } from './types';

const ITEMS_IDS = [
  { box: 'd130521', box2: 'b5091f1', title: 'b300c7a', text: '3ec66a7' },
  { box: '68e923c', box2: '725cd24', title: 'c58a2fb', text: '0d4fcb7' },
] as const;

export default function ChangingGameCalifornia({ s, c }: SectionProps<ChangingGameCaliforniaData>) {
  return (
    <Box id="385968c" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="780f2a9" c={c}>
        <Text id="0700ac0" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="788d860" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="d227215" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="84007aa" c={c}>
        <Box id="97d5c37" settings='{"background_background":"classic"}' c={c}>
          <Heading id="c6ec21a" d={s.title2} c={c} />
          <Text id="3af78cd" d={s.text2} c={c} />
        </Box>
        <Box id="d7a92a5" c={c}>
          <Box id="eee96dc" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="ec5063a" c={c}>
              <Heading id="19bc783" d={s.title3} c={c} />
              <Text id="1480a3c" d={s.text3} c={c} />
            </Box>
            <Image id="bb7fe76" d={s.photo} c={c} />
          </Box>
          <Box id="cf920c4" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="e880c1e" c={c}>
              <Heading id="07f3f44" d={s.title4} c={c} />
              <Text id="7fd9bb2" d={s.text3} c={c} />
            </Box>
          </Box>
          <Box id="e334ce3" settings='{"background_background":"classic"}' c={c}>
            <Box id="316cf6a" c={c}>
              <Heading id="338a63c" d={s.title5} c={c} />
              <Text id="7d8668f" d={s.text4} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="e9ede7a" c={c}>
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
      </Box>
    </Box>
  );
}
