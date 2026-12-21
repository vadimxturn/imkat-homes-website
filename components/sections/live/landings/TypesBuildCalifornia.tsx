// Elementor section 0580e7c (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Column, Heading, IconBox, Section, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { TypesBuildCaliforniaData } from './types';

const CARDS_IDS = [
  { card: '056323b' },
  { card: 'c5f08e3' },
  { card: 'dc50c8d' },
] as const;

export default function TypesBuildCalifornia({ s, c }: SectionProps<TypesBuildCaliforniaData>) {
  return (
    <Section id="0580e7c" cls="elementor-section-full_width elementor-section-height-default elementor-section-height-default" c={c}>
      <Column id="9bd6cd5" cls="elementor-col-100" c={c}>
        <Heading id="9539a20" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
        <Text id="0170220" cls="elementor-widget__width-initial" d={s.text} c={c} />
        <Box id="2cf2188" cls="e-grid e-con-boxed e-con e-parent" c={c}>
          {s.cards.map((item, i) => {
            const id = CARDS_IDS[i]!;
            return (
              <IconBox key={id.card} id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
            );
          })}
        </Box>
      </Column>
    </Section>
  );
}
