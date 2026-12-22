// What a project, model or blog page has besides the values an editor changes (content/project-pages/, model-pages/ and
// blog-posts/): photo sizes and smaller copies, related cards, classes the styles need. One file per page in
// content/page-copies/<projects|models|posts>/<main|reno>/<slug>.json, written by scripts/extract-copies.mjs.
import type { ModelCard } from './model';
import type { PagePath } from './content';
import type { Gallery, SizedPhoto } from './photo';
import type { PlanCard, RelatedCard } from './project';
import type { PostImage } from './post';

interface PageCopy {
  path: PagePath;
  /** The page's record in content/wp/pages*.json */
  id: string;
  /** Classes WordPress put on the page's root */
  rootClass: string;
}

/** `was`: the values as they were copied from live. The cards on other pages were copied with them, so a card is
 *  written again only for a value that is another by now (lib/data/projectEdits.ts, modelEdits.ts, postEdits.ts). */
export interface ProjectCopy extends PageCopy {
  was: { title: string; location: string; area: string; bedrooms: string; bathrooms: string };
  heroPhoto?: string;
  /** The top photos: the grid beside the title (all but the first) and the slider on phones */
  cover: Gallery;
  slider: { slides: SizedPhoto[]; thumbs: SizedPhoto[] };
  gallery: Gallery;
  /** WordPress media id of the video's cover photo */
  videoCoverId?: number;
  planCard?: PlanCard;
  related: RelatedCard[];
}

export interface ModelCopy extends PageCopy {
  was: { name: string; area: string; bedrooms: string; bathrooms: string; closets: string; heroPhoto: string };
  heroPhoto?: string;
  category: { label: string; href: string };
  floorPlan: { photo: SizedPhoto; mediaId: number };
  related: ModelCard[];
}

/** Blocks every post of a site shows word for word, kept with the post named in content/templates/post-page.json */
export interface PostShared {
  reviews: string;
  faq: string;
}

export interface PostCopy extends PageCopy {
  /** `category` is "" on a featured post, whose badge hides it */
  was: { title: string; category: string; date: string; photo: { url: string; alt: string } };
  badge: { kind: 'category' | 'featured'; label: string };
  image: PostImage;
  related: PagePath[];
  /** A block under the article, such as the cost calculator */
  afterArticleHtml?: string;
  /** The article as copied, only where its parts do not give the very same HTML; used until the parts are changed */
  bodyHtml?: string;
  /** Only for a post drawn from content/live-pages/, which has no file in content/blog-posts/ */
  only?: { category: string; nav: { anchor: string; label: string }[] };
  shared?: PostShared;
}
