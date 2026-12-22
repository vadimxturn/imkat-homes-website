// The Google reviews, everywhere on the site, from content/reviews.json (edited in the CMS). The live pages load theirs
// from an outside widget (Trustindex) into an empty slot under "Homeowners Love Building With IMKAT."; we load no
// outside scripts, so the slot shows the same reviews: two rows that move in opposite directions (public/wp/js/app.js
// makes the second copy each row needs).
import data from '@/content/reviews.json';

const { rating, count, url, reviews } = data;
const COLORS = ['#5A4B38', '#B8915F', '#0F0F0F', '#7A6A55', '#9C7A4E'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const card = (r, i) => {
  const name = esc(r.n);
  // a reviewer without a photo shows the first letter of the name
  const photo = r.a ? `<img alt="" height="40" loading="lazy" onerror="this.remove()" referrerpolicy="no-referrer" src="${esc(r.a)}" width="40"/>` : '';
  return (
    `<article class="imk-rev__card"><header class="imk-rev__head"><span class="imk-rev__avatar" style="background:${COLORS[i % COLORS.length]}"><span>${esc(r.n.trim().slice(0, 1).toUpperCase())}</span>${photo}</span>` +
    `<span class="imk-rev__who"><strong>${name}</strong><small>${esc(r.d)}</small></span><span aria-label="Google review" class="imk-rev__gi" role="img"></span></header>` +
    `<div aria-label="Rated 5 out of 5" class="imk-rev__stars" role="img"></div><p class="imk-rev__text">${esc(r.t)}</p>` +
    `<a class="imk-rev__more" href="${esc(url)}" rel="noopener" target="_blank">Read more<span class="screen-reader-text"> of ${name}’s review on Google</span></a></article>`
  );
};
const half = Math.ceil(reviews.length / 2);
const row = (list, from, direction) => `<div class="imk-rev__row imk-rev__row--${direction}"><div class="imk-rev__track" data-loop="">${list.map((r, i) => card(r, from + i)).join('')}</div></div>`;
const rows = `\n${row(reviews.slice(0, half), 0, 'left')}\n${row(reviews.slice(half), half, 'right')}\n`;
const wall = `<div class="imk-rev__wall">${rows}</div>`;

export const homeReviews = () => `<div class="imk-rev imk-rev--landing" style="padding:0;background:none">${wall}\n</div>`;
/** What is inside the wall itself, for components/sections/shared/ReviewsWall.tsx */
export const reviewsWall = () => rows;

const STAR = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#FBBC05" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
/** The whole section with its heading and rating, for the pages built from pieces (cities, packages, garage conversion) */
export const reviewsSection = () => `<section class="imk-rev" aria-labelledby="imk-rev-title">
  <div class="imk-rev__intro">
    <p class="imk-rev__eyebrow"><span aria-hidden="true"></span>Testimonials</p>
    <h2 id="imk-rev-title" class="imk-rev__title">Homeowners Love Building With IMKAT.</h2>
    <p class="imk-rev__sub">With hundreds of successful ADU projects completed, we’re proud to be one of the most trusted ADU builders across California. See what real homeowners have to say about working with our team.</p>
    <a class="imk-rev__badge" href="${esc(url)}" target="_blank" rel="noopener">
      <svg class="imk-rev__g" width="20" height="20" viewBox="0 0 48 48" aria-label="Google review" role="img"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
      <span class="imk-rev__badge-score">${rating}</span>
      <span class="imk-rev__badge-stars" aria-hidden="true">${STAR.repeat(5)}</span>
      <span class="imk-rev__badge-count">${count} Google reviews</span>
    </a>
  </div>
  ${wall}
</section>`;

// The stored pages (content/wp/html/ and others) carry their own copy of the wall and of the rating above it
const WALL = /<div class="imk-rev__wall">\s*<div class="imk-rev__row imk-rev__row--left">[\s\S]*?<div class="imk-rev__row imk-rev__row--right">[\s\S]*?<\/article><\/div><\/div>\s*<\/div>/g;
const BADGE = /<a class="imk-rev__badge"[\s\S]*?<\/a>/g;
export function storedReviews(html) {
  if (!html.includes('imk-rev__')) return html;
  return html.replace(WALL, () => wall).replace(BADGE, (a) =>
    a
      .replace(/(\shref=")[^"]*"/, (_, b) => `${b}${esc(url)}"`)
      .replace(/(badge-score">)[^<]*/, (_, b) => b + rating)
      .replace(/(badge-count">)[^<]*/, (_, b) => `${b}${count} Google reviews`),
  );
}

// The home page and the Reno pages have that empty widget slot under "Homeowners Love Building With IMKAT."
const SLOT = /(Homeowners Love Building With IMKAT[\s\S]{0,2500}?<div class="elementor-shortcode">)\s*(<\/div>)/g;
export const fillReviews = (html) => html.replace(SLOT, (all, before, after) => before + homeReviews() + after);
