// Section "hero" of the live city layout 29170 (Elementor container 2f679a42). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29170 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function HeroSection({ s, c }: { s: CityPageSections29170['hero']; c: CityPageContext }) {
  return (
    <Box id="2f679a42" cls="e-con-full e-flex e-con e-parent">
      <Box id="67271a41" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="8db00c8" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child">
          <Text id="7f23a132" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <Heading id="6c5b2906" cls="elementor-widget elementor-widget-theme-post-title elementor-page-title elementor-widget-heading" wt="theme-post-title.default" d={s.title} c={c} />
          <Text id="30d9e369" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
          <IconList id="eeda1f4" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list1} c={c} />
          <Button id="44ea27b4" cls="elementor-align-center elementor-mobile-align-justify elementor-widget__width-auto elementor-widget elementor-widget-button" d={s.button1} c={c} />
          <Box id="7e8cd108" cls="e-con-full e-flex e-con e-child">
            <Image id="2e0438fd" cls="elementor-widget elementor-widget-image" eager={1} d={s.photo1} c={c} />
            <IconList id="5e0f29b5" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list2} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="37dd160" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="3f97f281" cls="e-con-full e-flex e-con e-child">
          <Text id="574ba9f4" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <Heading id="4923207b" cls="elementor-widget elementor-widget-theme-post-title elementor-page-title elementor-widget-heading" wt="theme-post-title.default" copyOf={s.title} d={s.title} c={c} />
          <Text id="5542bb6e" cls="elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
          <IconList id="2f6a6912" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list3} c={c} />
        </Box>
        <Box id="8c7172" cls="e-con-full e-flex e-con e-child">
          <Button id="713248df" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit elementor-widget elementor-widget-button" d={s.button2} c={c} />
        </Box>
        <Box id="2b925589" cls="e-con-full e-flex e-con e-child">
          <Image id="531f9e26" cls="elementor-widget elementor-widget-image" eager={1} d={s.photo1} c={c} />
          <IconList id="6a40c9d5" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list4} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
