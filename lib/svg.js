import { createHash } from 'node:crypto';

// The footer and popups repeat large drawings (award badges, option icons, logos), and Next.js sends each page's
// HTML twice. Plain drawings are served once as a cached file (app/wp-svg/[file]/route.js) and referenced with <use>.
// The outer <svg> stays in the page, so its size, colour and CSS are unchanged. The header keeps its logo inline
// so it never flashes in late.
const MIN_LENGTH = 2000;
const NEEDS_PAGE = /url\(|href=|<style|<text|\bid=|\bclass=|currentColor/; // relies on the page around it
const SVG = /<svg\b([^>]*)>([\s\S]*?)<\/svg>/g;

const idOf = (inner) => createHash('sha1').update(inner).digest('hex').slice(0, 12);
const movable = (all, inner) => all.length >= MIN_LENGTH && !NEEDS_PAGE.test(inner);

export function linkSvgs(html) {
  return html.replace(SVG, (all, attrs, inner) =>
    movable(all, inner) ? `<svg${attrs}><use href="/wp-svg/${idOf(inner)}.svg#d"></use></svg>` : all);
}

/** file name -> SVG document, for every drawing linkSvgs() moves out of these HTML pieces */
export function svgFiles(pieces) {
  const files = {};
  for (const html of pieces) {
    for (const [all, , inner] of html.matchAll(SVG)) {
      if (movable(all, inner)) files[idOf(inner) + '.svg'] = `<svg xmlns="http://www.w3.org/2000/svg"><g id="d">${inner}</g></svg>`;
    }
  }
  return files;
}
