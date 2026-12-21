// Elementor section 06bc64d (the model and project lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, ProjectList } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AllProjectsData } from './types';

export default function AllProjects({ s, c }: SectionProps<AllProjectsData>) {
  return (
    <Box id="06bc64d" cls="e-con-full e-flex e-con e-parent" c={c}>
      <ProjectList id="303b88e" eager={4} d={s.projects} c={c} />
    </Box>
  );
}
