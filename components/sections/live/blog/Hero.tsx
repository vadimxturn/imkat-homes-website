// Elementor section ee936ca (the blog lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, PostFilter, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="ee936ca" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="a9a2d93" c={c}>
        <Text id="35ee0d3" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="995aaee" d={s.title} c={c} />
        <Text id="2443d7d" d={s.text} c={c} />
      </Box>
      <PostFilter id="447ceb0" d={s.posts} c={c} />
    </Box>
  );
}
