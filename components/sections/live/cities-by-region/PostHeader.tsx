// Elementor section f9d3399 (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Note, PostInfo } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PostHeaderData } from './types';

export default function PostHeader({ s, c }: SectionProps<PostHeaderData>) {
  return (
    <Box id="f9d3399" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="826b829" c={c}>
        <Box id="7fb84c1" cls="e-flex e-con-boxed e-con e-child" c={c}>
          <Box id="928dab5" c={c}>
            <Note id="04d5c97" d={s.note} c={c} />
            <PostInfo id="0fd5869" cls="elementor-align-left" d={s.info} c={c} />
          </Box>
          <Heading id="e3557eb" whole="elementor-widget elementor-widget-theme-post-title elementor-page-title elementor-widget-heading" wt="theme-post-title.default" d={s.title} c={c} />
        </Box>
      </Box>
      <Image id="c95e554" whole="elementor-widget elementor-widget-theme-post-featured-image elementor-widget-image" wt="theme-post-featured-image.default" eager={1} d={s.photo} c={c} />
    </Box>
  );
}
