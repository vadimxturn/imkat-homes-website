// Elementor section 3f2e774 (attached, detached and pool house ADUs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="3f2e774" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="4454807" settings='{"background_background":"classic"}' c={c}>
        <Box id="c9ff161" c={c}>
          <Text id="c946b2e" cls="elementor-hidden-mobile" d={s.eyebrow} c={c} />
          {s.title && <Heading id="2f494df" d={s.title} c={c} />}
          {s.text && <Text id="c8d0622" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.text} c={c} />}
          {s.title2 && <Heading id="b2065a9" d={s.title2} c={c} />}
          {s.text2 && <Text id="e699bbb" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.text2} c={c} />}
          {s.text3 && <Text id="9120b30" d={s.text3} c={c} />}
          <Text id="3a5016d" d={s.text4} c={c} />
          <IconList id="e1ffbe9" cls="elementor-hidden-mobile elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Button id="7355937" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
          {s.photo && (
            <Box id="e97ef4b" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
              <Image id="057f02f" eager={1} d={s.photo} c={c} />
              {s.list2 && <IconList id="18d323f" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list2} c={c} />}
            </Box>
          )}
          {s.photo2 && (
            <Box id="d50ecba" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
              <Image id="d28249b" eager={1} d={s.photo2} c={c} />
              {s.list3 && <IconList id="f8fa8ff" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list3} c={c} />}
            </Box>
          )}
          {s.photo3 && (
            <Box id="0ffde2c" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
              <Image id="e37accd" eager={1} d={s.photo3} c={c} />
              {s.list4 && <IconList id="dd4e905" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list4} c={c} />}
            </Box>
          )}
        </Box>
      </Box>
      <Box id="4a9b43b" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        {s.photo && (
          <Box id="8cee494" c={c}>
            <Image id="4ee520f" eager={1} d={s.photo} c={c} />
            {s.list5 && <IconList id="4c7a713" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list5} c={c} />}
          </Box>
        )}
        {s.photo4 && (
          <Box id="3eef553" c={c}>
            <Image id="9f2f16e" eager={1} d={s.photo4} c={c} />
            {s.list6 && <IconList id="8015954" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list6} c={c} />}
          </Box>
        )}
        {s.list7 && <IconList id="69de349" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list7} c={c} />}
        {s.photo3 && (
          <Box id="2921b7d" c={c}>
            <Image id="78423b7" eager={1} d={s.photo3} c={c} />
            {s.list8 && <IconList id="8d027b8" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list8} c={c} />}
          </Box>
        )}
        {s.list9 && <IconList id="ce49ff6" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list9} c={c} />}
      </Box>
    </Box>
  );
}
