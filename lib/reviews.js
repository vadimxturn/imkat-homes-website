import fs from 'node:fs';
import path from 'node:path';

// The live pages load their Google reviews from an outside widget (Trustindex) into an empty slot under
// "Homeowners Love Building With IMKAT.". We load no outside scripts, so the slot shows the same Google reviews from
// content/reviews-wall.html (30 verbatim 5-star reviews, built from content/reviews.json), kept in one place.
const wall = () => fs.readFileSync(path.join(process.cwd(), 'content', 'reviews-wall.html'), 'utf8');
export const homeReviews = () => `<div class="imk-rev imk-rev--landing" style="padding:0;background:none">${wall()}</div>`;
/** What is inside the wall itself, for components/sections/shared/ReviewsWall.tsx */
export const reviewsWall = () => wall().replace(/^\s*<div class="imk-rev__wall">|<\/div>\s*$/g, '');

// The home page and the Reno pages have that empty widget slot under "Homeowners Love Building With IMKAT."
const SLOT = /(Homeowners Love Building With IMKAT[\s\S]{0,2500}?<div class="elementor-shortcode">)\s*(<\/div>)/g;
export const fillReviews = (html) => html.replace(SLOT, (all, before, after) => before + homeReviews() + after);
