// Section "models" of the live city layout 7699 (Elementor container 7040c78). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, Models, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function ModelsSection({ s, c }: { s: CityPageSections7699['models']; c: CityPageContext }) {
  return (
    <Box id="7040c78" cls="e-con-full e-flex e-con e-parent">
      <Box id="bc937b0" cls="elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con-boxed e-con e-child">
        <Heading id="fb1f0fa" cls="elementor-widget__width-auto elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Heading id="cc7d248" cls="elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
        <Text id="2a2f9ec" cls="elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
      </Box>
      <Models id="750386d" cls="elementor-widget elementor-widget-shortcode" d={s.models} c={c} />
    </Box>
  );
}
