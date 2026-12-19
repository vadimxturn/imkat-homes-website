// Elementor section 874c199 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, HtmlBlock } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ScrollStoryData } from './types';

export default function ScrollStory({ s, c }: SectionProps<ScrollStoryData>) {
  return (
    <Box id="874c199" cls="e-con-full e-flex e-con e-parent" c={c}>
      <HtmlBlock id="4bcb194" eager={2} d={s.html} c={c} />
    </Box>
  );
}
