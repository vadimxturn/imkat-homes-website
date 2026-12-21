// Elementor section df48de8 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, ProjectGrid, Template, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { RecentProjectsData } from './types';

export default function RecentProjects({ s, c }: SectionProps<RecentProjectsData>) {
  return (
    <Box id="df48de8" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Template id="3edcc2b" cls="elementor-widget elementor-widget-template" template="1811" boxed c={c}>
        <Box id="6569a02" cls="e-con-full e-flex e-con e-parent" anchor="events" c={c}>
          <Box id="676c4c7f" c={c}>
            <Text id="68262a26" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
            <Heading id="2ef80b86" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
            <Heading id="c653c4a" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />
            <Text id="401b3781" cls="elementor-widget__width-inherit" d={s.text} c={c} />
          </Box>
          <ProjectGrid id="2019090c" cls="elementor-widget__width-inherit" eager={4} d={s.projects} c={c} />
        </Box>
      </Template>
    </Box>
  );
}
