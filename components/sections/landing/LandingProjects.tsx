// Finished projects (Elementor section of the city ad landing pages)
import { Box, Heading, HtmlBlock, ProjectGrid, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ProjectsData } from '@/types/landingBlocks';

export default function LandingProjects({ s, c }: SectionProps<ProjectsData>) {
  return (
    <Box id="cf2846c" cls="e-con-full ikl-reuse-586a366 e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="2be92321" c={c}>
        <Box id="426ad77f" cls="e-con-full ikl-hd e-flex e-con e-child" c={c}>
          {s.pill ? (
            <Text id="6720691" cls="elementor-widget__width-auto ikl-eb" d={s.pill} c={c} />
          ) : (
            <Heading id="9876807" cls="elementor-widget__width-auto ikl-eyebrow" d={s.title} c={c} />
          )}
          <Heading id="437896cf" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title2} c={c} />
          <Heading id="2bf564b3" cls="elementor-widget__width-inherit elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen" d={s.title3} c={c} />
          <Text id="426606e5" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <ProjectGrid id="57d7b995" cls="elementor-widget__width-inherit" d={s.projects} c={c} />
        <HtmlBlock id="2420022d" cls="elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen" d={s.html} c={c} />
      </Box>
    </Box>
  );
}
