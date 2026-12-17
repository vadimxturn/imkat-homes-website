// Section "why" of the live city layout 29183 (Elementor container 487c6594). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29183 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function WhySection({ s, c }: { s: CityPageSections29183['why']; c: CityPageContext }) {
  return (
    <Box id="487c6594" cls="e-con-full adu-city-section adu-cities-why e-flex e-con e-parent" settings={"{\"background_background\":\"classic\"}"}>
      <Box id="43e46c9a" cls="adu-cities-why__headwrap e-flex e-con-boxed e-con e-child">
        <Text id="705d62a2" cls="adu-city-badge elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="2187df71" cls="adu-cities-why__title adu-title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="387b6694" cls="adu-cities-why__sub elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
      </Box>
      <Box id="5670987" cls="adu-cities-why__cols e-flex e-con-boxed e-con e-child">
        <Box id="4f7999d9" cls="e-con-full adu-cities-why__col e-flex e-con e-child">
          <Image id="7bb38520" cls="adu-cities-why__img elementor-widget elementor-widget-image" d={s.photo1} c={c} />
          <Heading id="150a76f8" cls="adu-cities-why__col-title elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
          <Text id="55f3f67c" cls="adu-cities-why__col-text elementor-widget elementor-widget-text-editor" d={s.text3} c={c} />
        </Box>
        <Box id="b078445" cls="e-con-full adu-cities-why__col e-flex e-con e-child">
          <Image id="2bbe8fc5" cls="adu-cities-why__img elementor-widget elementor-widget-image" d={s.photo2} c={c} />
          <Heading id="5997fad" cls="adu-cities-why__col-title elementor-widget elementor-widget-heading" d={s.heading3} c={c} />
          <Text id="6442d5b7" cls="adu-cities-why__col-text elementor-widget elementor-widget-text-editor" d={s.text4} c={c} />
        </Box>
        <Box id="57e75061" cls="e-con-full adu-cities-why__col e-flex e-con e-child">
          <Image id="74de7aca" cls="adu-cities-why__img elementor-widget elementor-widget-image" d={s.photo3} c={c} />
          <Heading id="28c84ae" cls="adu-cities-why__col-title elementor-widget elementor-widget-heading" d={s.heading4} c={c} />
          <Text id="7b24ff08" cls="adu-cities-why__col-text elementor-widget elementor-widget-text-editor" d={s.text5} c={c} />
        </Box>
        <Box id="237c6f82" cls="e-con-full adu-cities-why__col e-flex e-con e-child">
          <Image id="2d1c656c" cls="adu-cities-why__img elementor-widget elementor-widget-image" d={s.photo4} c={c} />
          <Heading id="4286099e" cls="adu-cities-why__col-title elementor-widget elementor-widget-heading" d={s.heading5} c={c} />
          <Text id="2b70f418" cls="adu-cities-why__col-text elementor-widget elementor-widget-text-editor" d={s.text6} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
