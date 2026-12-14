import fs from 'node:fs';
import path from 'node:path';

// The live pages load their Google reviews from an outside widget. Here the same slot shows the reviews
// from our own home page, so they are updated in one place.
export function homeReviews() {
  const home = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', 'home.html'), 'utf8');
  const start = home.indexOf('<div class="imk-rev__wall"');
  const end = home.indexOf('</section>', start);
  if (start < 0 || end < 0) {
    console.warn('lib/reviews.js: no reviews found in content/wp/html/home.html');
    return '';
  }
  return `<div class="imk-rev imk-rev--landing" style="padding:0;background:none">${home.slice(start, end)}</div>`;
}

// Reno pages have the same empty widget slot under "Homeowners Love Building With IMKAT."
const SLOT = /(Homeowners Love Building With IMKAT[\s\S]{0,2500}?<div class="elementor-shortcode">)\s*(<\/div>)/g;
export const fillReviews = (html) => html.replace(SLOT, (all, before, after) => before + homeReviews() + after);
