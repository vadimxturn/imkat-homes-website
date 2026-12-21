// Elementor section 503a512 (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Posts, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { MoreArticlesGuideData } from './types';

export default function MoreArticlesGuide({ s, c }: SectionProps<MoreArticlesGuideData>) {
  return (
    <Box id="503a512" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="52c0308" c={c}>
        <Text id="520608f" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="b8e9c57" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="ffcc522" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Posts id="b7c9339" eager={2} d={s.posts} c={c} />
    </Box>
  );
}
