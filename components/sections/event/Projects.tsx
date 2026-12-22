// "Recently Completed ADUs": a heading and three projects (live event layout 1175).
import { SavedTemplate } from '@/components/elementor/Elementor';
import { Box, Heading, ProjectGrid, Text } from '@/components/sections/city-live/widgets';
import type { SharedSectionProps } from './context';

export default function EventProjects({ e, c }: SharedSectionProps<'projects'>) {
  const s = e.shared.projects;
  return (
    <Box id="153b7cd" cls="e-con-full e-flex e-con e-parent">
      <SavedTemplate id="74122ce" template="1811">
        <Box id="6569a02" cls="e-con-full e-flex e-con e-parent" anchor="events">
          <Box id="676c4c7f" cls="e-con-full e-flex e-con e-child">
            <Text id="68262a26" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.eyebrow} c={c} />
            <Heading id="2ef80b86" cls="elementor-widget__width-inherit elementor-hidden-mobile elementor-widget elementor-widget-heading" d={s.title} c={c} />
            <Heading id="c653c4a" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-widget elementor-widget-heading" d={s.titlePhone} c={c} />
            <Text id="401b3781" cls="elementor-widget__width-inherit elementor-widget elementor-widget-text-editor" d={s.text} c={c} />
          </Box>
          <ProjectGrid id="2019090c" cls="elementor-widget__width-inherit elementor-widget elementor-widget-shortcode" d={s.projects} c={c} />
        </Box>
      </SavedTemplate>
    </Box>
  );
}
