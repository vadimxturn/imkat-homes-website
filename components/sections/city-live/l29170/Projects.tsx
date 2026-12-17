// Section "projects" of the live city layout 29170 (Elementor container 646b0e2). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, CityProjects } from '@/components/sections/city-live/widgets';
import type { CityPageSections29170 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function ProjectsSection({ s, c }: { s: CityPageSections29170['projects']; c: CityPageContext }) {
  return (
    <Box id="646b0e2" cls="e-flex e-con-boxed e-con e-parent">
      <CityProjects id="87d864c" cls="elementor-widget elementor-widget-shortcode" d={s.projects} c={c} />
    </Box>
  );
}
