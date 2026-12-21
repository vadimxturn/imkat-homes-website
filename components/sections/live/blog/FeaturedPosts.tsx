// Elementor section eb9ea7f (the blog lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { BlogSlider, Box } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FeaturedPostsData } from './types';

export default function FeaturedPosts({ s, c }: SectionProps<FeaturedPostsData>) {
  return (
    <Box id="eb9ea7f" cls="e-con-full e-flex e-con e-parent" c={c}>
      <BlogSlider id="7814b1e" d={s.slider} c={c} />
    </Box>
  );
}
