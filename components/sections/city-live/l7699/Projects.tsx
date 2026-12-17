// Section "projects" of the live city layout 7699 (Elementor container 8476f17). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, ProjectGrid, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function ProjectsSection({ s, c }: { s: CityPageSections7699['projects']; c: CityPageContext }) {
  return (
    <Box id="8476f17" cls="e-con-full e-flex e-con e-parent">
      <Box id="2684503" cls="e-con-full e-flex e-con e-child">
        <Text id="79102dd" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="3fc4a65" cls="elementor-widget__width-inherit elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="f39e11a" cls="elementor-widget__width-inherit elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
      </Box>
      <ProjectGrid id="d875e6c" cls="elementor-widget elementor-widget-shortcode" d={s.projects} c={c} />
    </Box>
  );
}
