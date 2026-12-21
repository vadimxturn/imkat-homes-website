// Elementor section 0eef1b6 (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="0eef1b6" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="730913d" settings='{"background_background":"classic"}' c={c}>
        <Box id="c6efef7" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings='{"position":"absolute"}' c={c}>
          <Text id="e7b974a" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="3bcfbe3" cls="elementor-hidden-mobile" d={s.title} c={c} />
          <Text id="3746ca7" d={s.text} c={c} />
          <Box id="c237e18" c={c}>
            <Button id="d207ea4" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
            <Button id="b186a98" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />
          </Box>
          {s.photo && (
            <Box id="4cbd136" c={c}>
              <Image id="8f937dd" eager={1} d={s.photo} c={c} />
              {s.list && <IconList id="ccb9bb3" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />}
            </Box>
          )}
          {s.photo2 && (
            <Box id="39923b0" c={c}>
              <Image id="7ef5608" eager={1} d={s.photo2} c={c} />
              {s.list2 && <IconList id="dafa0ad" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />}
            </Box>
          )}
          {s.photo3 && (
            <Box id="3e7a293" c={c}>
              <Image id="e1d2968" eager={1} d={s.photo3} c={c} />
              {s.list3 && <IconList id="333dbb6" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list3} c={c} />}
            </Box>
          )}
          {s.photo4 && (
            <Box id="5c590cc" c={c}>
              <Image id="665a49a" eager={1} d={s.photo4} c={c} />
              {s.list4 && <IconList id="f37bfa5" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list4} c={c} />}
            </Box>
          )}
        </Box>
      </Box>
      {s.text2 && (
        <Box id="0934ca3" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Box id="187f1f8" c={c}>
            <Text id="56c5608" cls="elementor-widget__width-auto" d={s.text2} c={c} />
            {s.title2 && <Heading id="b9264be" cls="elementor-hidden-widescreen elementor-hidden-desktop" d={s.title2} c={c} />}
            {s.text3 !== undefined && <Text id="ed8d540" d={s.text3} c={c} />}
          </Box>
          {s.button3 && (
            <Box id="ff43255" c={c}>
              <Button id="0ab5063" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button3} c={c} />
              {s.button4 && <Button id="c49b9ba" cls="elementor-align-left elementor-mobile-align-justify" d={s.button4} c={c} />}
            </Box>
          )}
          {s.photo && (
            <Box id="11299c3" c={c}>
              <Image id="cf7a5c9" eager={1} d={s.photo} c={c} />
              {s.list && <IconList id="691c0a2" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />}
            </Box>
          )}
          {s.photo2 && (
            <Box id="335bf82" c={c}>
              <Image id="982de32" eager={1} d={s.photo2} c={c} />
              {s.list2 && <IconList id="d42215a" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />}
            </Box>
          )}
          {s.photo3 && (
            <Box id="469eace" c={c}>
              <Image id="1114a6f" eager={1} d={s.photo3} c={c} />
              {s.list3 && <IconList id="2085c5d" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list3} c={c} />}
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
