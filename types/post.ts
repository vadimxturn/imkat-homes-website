// One blog post's content, the same shape for a captured WordPress post and for a new article written as data.
import type { PagePath, SiteId } from './content';

export interface PostImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** WordPress's own copies of the photo, when it has them */
  srcSet?: string;
  sizes?: string;
  className: string;
}

export interface PostFaqItem {
  question: string;
  /** May hold simple HTML (links, bold) */
  answerHtml: string;
}

export interface Post {
  path: PagePath;
  site: SiteId;
  /** Which section list of content/templates/post-page.json draws it: "main", "reno", "renoGuide" or "phoenixGuide" */
  layout: 'main' | 'reno' | 'renoGuide' | 'phoenixGuide';
  /** Classes WordPress put on the post's root (post id, categories); the page styles use some of them */
  rootClass: string;
  badge: { kind: 'category' | 'featured'; label: string };
  /** The post's category, shown on its card in other posts (a featured post's badge says "Featured Blog" instead) */
  category: string;
  /** As shown: "September 28, 2026" */
  dateLabel: string;
  title: string;
  image: PostImage;
  /** The article's table of contents */
  nav: { anchor: string; label: string }[];
  /** The article itself: rich text */
  bodyHtml: string;
  /** A block placed under the article, such as the cost calculator (one element of HTML) */
  afterArticleHtml?: string;
  /** "More articles" cards, by page address */
  related: PagePath[];
  /** Questions of this article; posts without their own show the site's common questions */
  faq?: PostFaqItem[];
}
