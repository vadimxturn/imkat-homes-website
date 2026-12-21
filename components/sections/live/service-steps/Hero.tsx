// Elementor section 4094c07 (ADU design, engineering, permits and pre-construction). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="4094c07" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="ead4acf" settings='{"background_background":"classic"}' c={c}>
        <Box id="4e2023c" c={c}>
          <Text id="185eff7" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="4214322" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="078b18b" cls="elementor-widget__width-inherit" d={s.text} c={c} />
          <IconList id="f940417" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Button id="67d4b93" cls="elementor-align-left elementor-mobile-align-left" d={s.button} c={c} />
          {s.photo && (
            <Box id="31f9332" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
              <Image id="6051b80" eager={1} d={s.photo} c={c} />
              {s.list2 && <IconList id="2434a81" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />}
            </Box>
          )}
          {s.photo && (
            <Box id="065898f" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" c={c}>
              <Image id="af68ed4" eager={1} d={s.photo} c={c} />
              {s.list3 && <IconList id="e692391" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list3} c={c} />}
            </Box>
          )}
          {s.photo2 && (
            <Box id="bed3c0e" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
              <Image id="22c89cb" eager={1} d={s.photo2} c={c} />
              {s.list4 && <IconList id="4f38cc1" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list4} c={c} />}
            </Box>
          )}
          {s.photo2 && (
            <Box id="5f17f3e" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" c={c}>
              <Image id="53d6c42" eager={1} d={s.photo2} c={c} />
              {s.list5 && <IconList id="17abcc3" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list5} c={c} />}
            </Box>
          )}
          {s.photo3 && (
            <Box id="0e09866" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
              <Image id="5fe8c4b" eager={1} d={s.photo3} c={c} />
              {s.list6 && <IconList id="eb4bd14" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list6} c={c} />}
            </Box>
          )}
          {s.photo3 && (
            <Box id="5f4719a" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" c={c}>
              <Image id="d89686c" eager={1} d={s.photo3} c={c} />
              {s.list7 && <IconList id="4d9c9a5" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list7} c={c} />}
            </Box>
          )}
          {s.photo4 && (
            <Box id="1761564" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
              <Image id="09488ad" eager={1} d={s.photo4} c={c} />
              {s.list8 && <IconList id="3f38691" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list8} c={c} />}
            </Box>
          )}
          {s.photo4 && (
            <Box id="51e87b0" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" c={c}>
              <Image id="6f78179" eager={1} d={s.photo4} c={c} />
              {s.list9 && <IconList id="741e535" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list9} c={c} />}
            </Box>
          )}
        </Box>
        <Box id="c3e6b0b" settings='{"background_background":"classic"}' c={c}>
          <Box id="1434f3f" c={c}>
            <Box id="01af723" c={c}>
              <Heading id="2313eea" cls="elementor-widget__width-initial" d={s.title2} c={c} />
              <Image id="56ad026" d={s.photo5} c={c} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
