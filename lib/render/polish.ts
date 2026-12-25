// The fixes every page body gets while rendering: captured WordPress HTML and the captured pieces that templates reuse
// (cards, calculator, reviews). The compact calculator of tools/clean_calc.py becomes the original one here. Pages built from components need none of this for their own markup.
import { getPage, allPaths } from '@/lib/content';
import { withAlt, fixCopy, linkName, localLinks, localMedia, nameLinks, oneRating, singleH1 } from '@/lib/seo';
import { responsive, lazyImages } from '@/lib/images';
import { lightInline } from '@/lib/backgrounds';
import { postList } from '@/lib/blogList';
import { withProjectCards } from '@/lib/data/projectEdits';
import { withModelCards } from '@/lib/data/modelEdits';
import { storedReviews } from '@/lib/reviews';
import { withPostCards } from '@/lib/data/postEdits';
import { restoreCalculators } from '@/lib/calculator/fromCompact';
import { withRegionLinks } from '@/lib/regions.mjs';
import { withoutOffCards } from '@/lib/takenOff.mjs';

// left over from the old WordPress cache plugin: it gives whole sections no height until they are drawn, so the page jumps
const LAZY_RENDER = / data-wpr-lazyrender(="[^"]*")?/g;
// a captured page asked for its full-size hero photo even on phones, next to the small copy they really show
const FULL_PRELOAD = /<link\b[^>]*\bas="image"[^>]*>/g;

let paths: Set<string> | undefined;
/** Every page address the app serves */
export const pathSet = (): Set<string> => (paths ??= new Set<string>(allPaths()));

/** Names links that hold only a logo or photo after the page they open */
const titleOf = (p: string): string | undefined => getPage(p)?.title;
export const named = (html: string): string => nameLinks(html, titleOf);
/** The accessible name of a link that holds only an icon or a photo (lib/seo.js) */
export const linkLabel = (href: string): string | undefined => linkName(href, titleOf);

// The short project list on phones ended in a "Load more" button that needed WordPress; it now leads to all projects
function moreProjects(html: string, site: string): string {
  if (!html.includes('id="projects-mobile-grid-list"')) return html;
  const href = pathSet().has(`/${site}/adu-projects/`) ? `/${site}/adu-projects/` : '/adu-projects/';
  return html.replace(/<button\b[^>]*class="load-more-mg-btn"[^>]*>[\s\S]*?<\/button>/g, `<a class="load-more-mg-btn" href="${href}">See all projects</a>`);
}

export interface PolishOptions {
  /** "main" or "reno"; office sites are part of "main" */
  site: string;
  /** Root of the WordPress assets of the page ("/wp" or "/wp/reno") */
  wpBase: string;
  /** Reno pages keep their own rating */
  reno: boolean;
  /** Photos at the top that load at once; the rest wait until the visitor gets near them */
  eager?: number;
}

export function polishHtml(html: string, { site, wpBase, reno, eager = 4 }: PolishOptions): string {
  // links to a city page lead to its address on its office's site (lib/regions.mjs)
  let out: string = withRegionLinks(fixCopy(localMedia(postList(restoreCalculators(withPostCards(withModelCards(withProjectCards(storedReviews(withoutOffCards(html)))))), wpBase))));
  out = singleH1(localLinks(withAlt(out), pathSet()));
  out = named(lazyImages(responsive(out), eager));
  if (!reno) out = oneRating(out);
  return lightInline(moreProjects(out, reno ? 'reno' : site).replace(LAZY_RENDER, '').replace(FULL_PRELOAD, ''));
}
