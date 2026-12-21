// Elementor section a9103e4 (interior packages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

const TEXTS_IDS = [
  { eyebrow: '100e9f2' },
  { eyebrow: 'cc16a5c' },
  { eyebrow: '77e9507' },
] as const;

const TEXTS_2_IDS = [
  { eyebrow: '9853b4b' },
  { eyebrow: 'be7105e' },
  { eyebrow: 'c565afb' },
] as const;

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="a9103e4" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="e02cfa2" settings='{"background_background":"classic"}' c={c}>
        <Box id="23419fb" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
          {s.texts.map((item, i) => {
            const id = TEXTS_IDS[i]!;
            return (
              <Text key={id.eyebrow} id={id.eyebrow} d={item.eyebrow} c={c} />
            );
          })}
          <Box id="f327d94" c={c}>
            <Button id="1a13f6e" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
            <Button id="8c1b0aa" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />
          </Box>
          <Box id="f1fd3af" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
            <Image id="cfcabbe" eager={1} d={s.photo} c={c} />
            <IconList id="39e15d4" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="160a518" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="e413f21" c={c}>
          {s.texts2.map((item, i) => {
            const id = TEXTS_2_IDS[i]!;
            return (
              <Text key={id.eyebrow} id={id.eyebrow} d={item.eyebrow} c={c} />
            );
          })}
          <Box id="a4fd41b" c={c}>
            <Button id="40ab76d" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
            <Button id="a772132" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />
          </Box>
        </Box>
        <Box id="e0be9c1" c={c}>
          <Image id="2ca58cc" eager={1} d={s.photo} c={c} />
          <IconList id="d43b6d2" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
