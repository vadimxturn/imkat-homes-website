// Elementor section 319f6bd (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { TurnkeyServiceBuildData } from './types';

const CARDS_IDS = [
  { card: 'fff0b36' },
  { card: '6682126' },
  { card: 'b690caa' },
  { card: '97cea44' },
] as const;

export default function TurnkeyServiceBuild({ s, c }: SectionProps<TurnkeyServiceBuildData>) {
  return (
    <Box id="319f6bd" cls="e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Text id="242c37a" d={s.eyebrow} c={c} />
      <Image id="df01a5b" d={s.photo} c={c} />
      <Heading id="aa262d9" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
      <Box id="6227f71" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.cards.map((item, i) => {
          const id = CARDS_IDS[i]!;
          return (
            <IconBox key={id.card} id={id.card} cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default" d={item.card} c={c} />
          );
        })}
      </Box>
      <Box id="7d21c72" settings='{"background_background":"classic"}' to={s.link} c={c}>
        <Heading id="1155319" d={s.title2} c={c} />
        <IconList id="ce65a18" cls="elementor-icon-list--layout-inline elementor-list-item-link-full_width" d={s.list} c={c} />
      </Box>
    </Box>
  );
}
