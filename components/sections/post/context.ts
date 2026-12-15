import type { Post } from '@/types/post';
import type { SiteSettings } from '@/types/site';
import type { PostShared } from '@/lib/data/postFragments';

/** What every post section gets besides its own settings */
export interface PostContext {
  post: Post;
  site: SiteSettings;
  /** The site's blocks every post shows as captured */
  shared: PostShared;
  /** A post this one links to (its related cards) */
  postAt: (path: string) => Post;
  /** Fills the {tokens} of template text */
  t: (text: string) => string;
  /** A link of the template, for this post's site */
  href: (href: string) => string;
  /** The page fixes for a piece of captured or rich HTML (links, photo sizes, Nevada copy) */
  polish: (html: string) => string;
}

export interface PostSectionProps<S> {
  section: S;
  ctx: PostContext;
}
