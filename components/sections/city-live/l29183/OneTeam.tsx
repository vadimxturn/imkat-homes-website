// Section "oneTeam" of the live city layout 29183 (Elementor container 43245857). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29183 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function OneTeamSection({ s, c }: { s: CityPageSections29183['oneTeam']; c: CityPageContext }) {
  return (
    <Box id="43245857" cls="adu-city-section adu-cities-dual e-flex e-con-boxed e-con e-parent">
      <Box id="7860a192" cls="e-con-full adu-cities-dual__card e-flex e-con e-child">
        <Box id="3841fe2e" cls="e-con-full adu-cities-dual__photo-box e-flex e-con e-child">
          <Image id="7dde85a2" cls="adu-cities-dual__photo elementor-widget elementor-widget-image" d={s.photo1} c={c} />
        </Box>
        <Box id="ba7f575" cls="e-con-full adu-cities-dual__body e-flex e-con e-child">
          <Box id="849595d" cls="e-con-full adu-cities-dual__titlerow e-flex e-con e-child">
            <Image id="7752de18" cls="adu-cities-dual__icon elementor-widget elementor-widget-image" d={s.photo2} c={c} />
            <Heading id="6c3830f9" cls="adu-cities-dual__title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
          </Box>
          <Text id="6205d313" cls="adu-cities-dual__text elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        </Box>
      </Box>
      <Box id="30a8973b" cls="e-con-full adu-cities-dual__card e-flex e-con e-child">
        <Box id="6f1df4d9" cls="e-con-full adu-cities-dual__photo-box e-flex e-con e-child">
          <Image id="374a940c" cls="adu-cities-dual__photo elementor-widget elementor-widget-image" d={s.photo3} c={c} />
        </Box>
        <Box id="771ff786" cls="e-con-full adu-cities-dual__body e-flex e-con e-child">
          <Box id="30dccaa7" cls="e-con-full adu-cities-dual__titlerow e-flex e-con e-child">
            <Image id="bd452c9" cls="adu-cities-dual__icon elementor-widget elementor-widget-image" d={s.photo4} c={c} />
            <Heading id="59c97262" cls="adu-cities-dual__title elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
          </Box>
          <Text id="2064454b" cls="adu-cities-dual__text elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
