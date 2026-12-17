// Section "directory" of the live city layout 29183 (Elementor container 58f2df64). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, CityDirectory, Heading, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29183 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function DirectorySection({ s, c }: { s: CityPageSections29183['directory']; c: CityPageContext }) {
  return (
    <Box id="58f2df64" cls="adu-city-section adu-cities-find e-flex e-con-boxed e-con e-parent">
      <Box id="554d7521" cls="adu-cities-find__head e-flex e-con-boxed e-con e-child">
        <Text id="5f4b514c" cls="adu-city-badge elementor-widget__width-auto elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="7606d365" cls="adu-cities-find__title adu-title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="443c9d16" cls="adu-cities-find__sub elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
      </Box>
      <CityDirectory id="3e63b4bc" cls="elementor-widget elementor-widget-shortcode" eager={2} d={s.cities} c={c} />
    </Box>
  );
}
