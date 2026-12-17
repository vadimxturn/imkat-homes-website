// Section "hero" of the live city layout 7699 (Elementor container 7e163fc). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function HeroSection({ s, c }: { s: CityPageSections7699['hero']; c: CityPageContext }) {
  return (
    <Box id="7e163fc" cls="e-con-full e-flex e-con e-parent">
      <Box id="9cbb4c0" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="3b11473" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child">
          <Text id="e1b1267" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <Heading id="d7558e0" cls="elementor-widget elementor-widget-theme-post-title elementor-page-title elementor-widget-heading" wt="theme-post-title.default" d={s.title} c={c} />
          {s.text2 && <Text id="a8b2f56" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />}
          <Text id="846cbc5" cls="elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-text-editor" d={s.text3} c={c} />
          <IconList id="88c4f28" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list1} c={c} />
          <Button id="43f2c55" cls="elementor-align-center elementor-mobile-align-justify elementor-widget__width-auto elementor-widget elementor-widget-button" d={s.button1} c={c} />
          <Box id="8d8c27f" cls="e-con-full e-flex e-con e-child">
            <Image id="8cbc613" cls="elementor-widget elementor-widget-image" eager={1} d={s.photo1} c={c} />
            <IconList id="6af9676" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list2} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="301363b" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="dde488f" cls="e-con-full e-flex e-con e-child">
          <Text id="11a90ec" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <Heading id="c8132e5" cls="elementor-widget elementor-widget-theme-post-title elementor-page-title elementor-widget-heading" wt="theme-post-title.default" copyOf={s.title} d={s.title} c={c} />
          {s.text2 && <Text id="5f1629d" cls="elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />}
          <IconList id="47c4478" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list1} c={c} />
        </Box>
        <Box id="8bea033" cls="e-con-full e-flex e-con e-child">
          <Button id="af98ea5" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit elementor-widget elementor-widget-button" d={s.button2} c={c} />
        </Box>
        <Box id="29fde1b" cls="e-con-full e-flex e-con e-child">
          <Image id="eaed8f6" cls="elementor-widget elementor-widget-image" eager={1} d={s.photo1} c={c} />
          <IconList id="7e7a392" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list3} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
