// Section "hero" of the live city layout 29183 (Elementor container 645fd075). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29183 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function HeroSection({ s, c }: { s: CityPageSections29183['hero']; c: CityPageContext }) {
  return (
    <Box id="645fd075" cls="e-con-full e-flex e-con e-parent">
      <Box id="1795f01b" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="71fd9b5d" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child">
          <Text id="30ed0ea3" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <Heading id="68c27822" cls="elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
          <Text id="104ac44" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
          <Text id="73c0d5f3" cls="elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-text-editor" d={s.text3} c={c} />
          <IconList id="68ef8a01" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list1} c={c} />
          <Button id="712f4dbc" cls="elementor-align-center elementor-mobile-align-justify elementor-widget__width-auto elementor-widget elementor-widget-button" d={s.button1} c={c} />
          <Box id="3be8c51a" cls="e-con-full e-flex e-con e-child">
            <Image id="289c25c7" cls="elementor-widget elementor-widget-image" eager={1} d={s.photo1} c={c} />
            <IconList id="676f973c" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list2} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="4415c9ea" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="3bde9319" cls="e-con-full e-flex e-con e-child">
          <Text id="7b90d887" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <Heading id="6928a8cb" cls="elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
          <Text id="6c873ec" cls="elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
          <IconList id="2331a1c6" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list1} c={c} />
        </Box>
        <Box id="4702979d" cls="e-con-full e-flex e-con e-child">
          <Button id="5700ce52" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit elementor-widget elementor-widget-button" d={s.button1} c={c} />
        </Box>
        <Box id="99a1909" cls="e-con-full e-flex e-con e-child">
          <Image id="5be6849a" cls="elementor-widget elementor-widget-image" eager={1} d={s.photo1} c={c} />
          <IconList id="50ef5589" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list3} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
