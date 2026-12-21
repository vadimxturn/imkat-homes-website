// Elementor section 4fcd6f5 (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Article, Box } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PostArticleData } from './types';

export default function PostArticle({ s, c }: SectionProps<PostArticleData>) {
  return (
    <Box id="4fcd6f5" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Article id="38afeb2" eager={1} d={s.article} c={c} />
    </Box>
  );
}
