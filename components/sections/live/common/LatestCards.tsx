// Elementor section aad7c7e (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Posts, ProjectGrid, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LatestCardsData } from './types';

export default function LatestCards({ s, c }: SectionProps<LatestCardsData>) {
  return (
    <Box id="aad7c7e" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="67abcd8" c={c}>
        <Text id="2f892dc" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="00a5f29" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="d11f31f" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      {s.projects && <ProjectGrid id="ea86d82" cls="elementor-widget__width-inherit" eager={4} d={s.projects} c={c} />}
      {s.posts && (
        <Box id="01d7a43" c={c}>
          <Posts id="8bcc260" d={s.posts} c={c} />
        </Box>
      )}
    </Box>
  );
}
