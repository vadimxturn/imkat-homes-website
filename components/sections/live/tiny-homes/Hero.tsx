// Elementor section 4b90b2d (tiny homes). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

const TEXTS_IDS = [
  { eyebrow: 'c5c7014' },
  { eyebrow: '07fbaf4' },
  { eyebrow: 'eecef05' },
] as const;

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="4b90b2d" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="0061833" settings='{"background_background":"classic"}' c={c}>
        <Box id="639bba5" c={c}>
          {s.texts.map((item, i) => {
            const id = TEXTS_IDS[i]!;
            return (
              <Text key={id.eyebrow} id={id.eyebrow} d={item.eyebrow} c={c} />
            );
          })}
          <IconList id="4429e35" cls="elementor-hidden-mobile elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Box id="4326070" c={c}>
            <Button id="5e9cc0f" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
            <Button id="84ea753" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />
          </Box>
          <Box id="248abcd" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
            <Image id="73b2345" eager={1} d={s.photo} c={c} />
            <IconList id="bef116e" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="2ac62c7" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="04f70c3" c={c}>
          <Image id="3b73e0a" eager={1} d={s.photo} c={c} />
          <IconList id="c4f3a91" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list3} c={c} />
        </Box>
        <IconList id="1a8b58c" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
      </Box>
    </Box>
  );
}
