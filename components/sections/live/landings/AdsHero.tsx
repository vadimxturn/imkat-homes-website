// Elementor section 57931be1 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Icon, IconList, Rating, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AdsHeroData } from './types';

const ICONS_IDS = [
  { icon: 'cc581f' },
  { icon: '72f0665e' },
  { icon: '1080bafc' },
  { icon: '5120b42f' },
] as const;

export default function AdsHero({ s, c }: SectionProps<AdsHeroData>) {
  return (
    <Box id="57931be1" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="4451a8f2" c={c}>
        <Text id="2471da9" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="52e495ef" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
        <Text id="53eed396" d={s.text} c={c} />
        <IconList id="2008c8bc" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Button id="59f5ef49" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
      <Box id="53d114ad" c={c}>
        <Box id="14353a96" c={c}>
          <Box id="5d201f3a" c={c}>
            {s.icons.map((item, i) => {
              const id = ICONS_IDS[i]!;
              return (
                <Icon key={id.icon} id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
              );
            })}
          </Box>
          <Box id="407bb06" c={c}>
            <Box id="40e8ad7c" c={c}>
              <Text id="77f286c7" d={s.text2} c={c} />
              <Rating id="5de26ad5" d={s.rating} c={c} />
            </Box>
            <Text id="a73573b" d={s.text3} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
