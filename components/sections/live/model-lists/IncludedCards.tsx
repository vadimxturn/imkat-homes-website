// Elementor section 03fade3 (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { IncludedCardsData } from './types';

const ITEMS_IDS = [
  { box: '54c59f0', card: 'c6e85e4' },
  { box: 'f1fc02c', card: '5209719' },
  { box: '054068e', card: 'dec985e' },
  { box: '60b5257', card: '538193c' },
  { box: 'af388c8', card: '5212c68' },
  { box: '69224be', card: 'aee35cb' },
] as const;

export default function IncludedCards({ s, c }: SectionProps<IncludedCardsData>) {
  return (
    <Box id="03fade3" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="e33ef71" settings='{"background_background":"classic"}' c={c}>
        <Box id="fe96b68" c={c}>
          <Text id="88f43ae" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="5761a54" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
          <Heading id="4c7ce7e" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title} c={c} />
          <Text id="97ce243" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="4843ee7" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
              </Box>
            );
          })}
        </Box>
        <Box id="2ebd297" settings='{"background_background":"classic"}' c={c}>
          <Box id="9251545" cls="e-con-full el-floating e-flex e-con e-child" c={c}>
            <Image id="98e2426" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
            <Text id="d44a358" cls="elementor-widget-mobile__width-initial" d={s.text2} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
