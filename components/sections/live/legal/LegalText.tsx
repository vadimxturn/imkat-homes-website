// Elementor section 1b20178 (privacy policy and terms). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LegalTextData } from './types';

const TEXTS_IDS = [
  { eyebrow: 'd0edf8d' },
  { eyebrow: '91184d5' },
  { eyebrow: 'ebc65b9' },
  { eyebrow: '2bfb48b' },
  { eyebrow: '2704c5c' },
] as const;

const ITEMS_IDS = [
  { box: '80593d9', title: 'ecda89e', text: '9c0d7de' },
  { box: '5ab3eae', title: 'c0ed7d0', text: '28c6917' },
  { box: 'a0c0f5c', title: '3298f01', text: '73dc06c' },
  { box: '24fd86c', title: '11a336e', text: 'd9f6f3e' },
  { box: '115f0fe', title: '0b2ce99', text: '9788071' },
] as const;

const ITEMS_2_IDS = [
  { box: '21fe4b1', title: '3b085ba', text: 'aed3e0d' },
  { box: '65a9ead', title: 'cec0438', text: '77e2ce1' },
  { box: '8b8db67', title: '05aa450', text: '36ebf29' },
  { box: '9fb4eb2', title: 'e543479', text: 'b71ae88' },
  { box: '1bfac61', title: '1f9d100', text: '5bda3dc' },
] as const;

export default function LegalText({ s, c }: SectionProps<LegalTextData>) {
  return (
    <Box id="1b20178" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="110274d" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <Box id="763c45b" settings='{"sticky":"top","sticky_offset":60,"sticky_parent":"yes","sticky_on":["widescreen","desktop","tablet","mobile"],"sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
          <Heading id="c24aa54" d={s.title} c={c} />
          {s.texts?.map((item, i) => {
            const id = TEXTS_IDS[i]!;
            return (
              <Text key={id.eyebrow} id={id.eyebrow} d={item.eyebrow} c={c} />
            );
          })}
        </Box>
      </Box>
      <Box id="5a7916a" c={c}>
        <Heading id="29b0f5a" d={s.title2} c={c} />
        <Box id="810a09c" c={c}>
          <Text id="26aa475" d={s.text} c={c} />
          <Text id="ea3b161" d={s.text2} c={c} />
          <Box id="d22ac12" anchor="information" c={c}>
            <Heading id="fc1e18f" d={s.title3} c={c} />
            <Text id="ad8a474" d={s.text3} c={c} />
          </Box>
          <Box id="d61a76c" anchor="personal" c={c}>
            <Heading id="eb2cea4" d={s.title4} c={c} />
            <Text id="6bad44a" d={s.text4} c={c} />
          </Box>
          {s.title5 && (
            <Box id="9e5f794" c={c}>
              <Heading id="5757f64" d={s.title5} c={c} />
              {s.text5 && <Text id="59874a9" d={s.text5} c={c} />}
            </Box>
          )}
          <Box id="fc6cec3" anchor="security" c={c}>
            <Heading id="8a5d2ff" d={s.title6} c={c} />
            <Text id="929043c" d={s.text6} c={c} />
          </Box>
          <Box id="d57dcd9" anchor="changes" c={c}>
            <Heading id="eebd249" d={s.title7} c={c} />
            <Text id="69225d9" d={s.text7} c={c} />
          </Box>
          <Box id="2c93fa8" anchor="contact" c={c}>
            <Heading id="7325e4b" d={s.title8} c={c} />
            <Text id="6e1a2a6" d={s.text8} c={c} />
          </Box>
          {s.items?.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Text id={id.text} d={item.text} c={c} />
              </Box>
            );
          })}
          {s.title9 && (
            <Box id="2cf6a3b" c={c}>
              <Heading id="66af60f" d={s.title9} c={c} />
              {s.text9 && <Text id="44c53f3" d={s.text9} c={c} />}
              {s.text10 && <Text id="f070d77" d={s.text10} c={c} />}
            </Box>
          )}
          {s.items2?.map((item, i) => {
            const id = ITEMS_2_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Text id={id.text} d={item.text} c={c} />
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
