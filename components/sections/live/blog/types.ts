// What each section holds (the blog lists). Written by scripts/live-pages.py.
import type { HeadingData, Html } from '@/types/cityPageWidgets';
import type { BlogSliderData, PostFilterData } from '@/types/liveBlocks';

export interface HeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  posts: PostFilterData;
}

export interface FeaturedPostsData {
  slider: BlogSliderData;
}
