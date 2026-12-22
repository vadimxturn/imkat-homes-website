// The values of a finished project (content/project-pages/), and its cards on other pages.
import { attr, newPhoto, text, tidy } from './eventFields.mjs';

/** @typedef {{ url: string, alt: string }} Photo */
/** @typedef {{ title: string, location: string, area: string, bedrooms: string, bathrooms: string, yearBuilt: string, style: string, details: string, highlightTitle: string, highlightText: string, tourUrl: string, videoUrl: string, videoCover: string, topPhotos: Photo[], gallery: Photo[] }} ProjectFields */
/** The values a card shows; of the photos only the first is needed
 *  @typedef {Pick<ProjectFields, 'title' | 'location' | 'area' | 'bedrooms' | 'bathrooms' | 'topPhotos'>} CardFields */

/** The names of the values in `fields` that are not those of `was` */
export const projectChanges = (was, fields) => Object.keys(was).filter((k) => JSON.stringify(was[k]) !== JSON.stringify(fields[k]));

/** A photo's file without its size, to see whether a card shows the same one */
const fileOf = (url) => url.split('/').pop().replace(/\.\w+$/, '').replace(/-\d+x\d+$/, '').replace(/-scaled$/, '');
const CARD = /<div class="project-item(?:-mg)?">/g;

/** The project cards in `html` (large ones and the small ones on phones) with the changed values of each project.
 *  @param {string} html @param {(path: string) => { was: CardFields, now: CardFields } | null} edited */
export function writeProjectCards(html, edited) {
  let out = '';
  let done = 0;
  CARD.lastIndex = 0;
  for (let m; (m = CARD.exec(html)); ) {
    // to the end of the card's own <div>
    const tags = /<(\/?)div\b[^>]*>/g;
    tags.lastIndex = m.index + m[0].length;
    let end = html.length;
    for (let depth = 1, t; (t = tags.exec(html)); ) if (!(depth += t[1] ? -1 : 1)) { end = tags.lastIndex; break; }
    const card = html.slice(m.index, end);
    const path = card.match(/<a\b[^>]*\bhref="(?:https:\/\/(?:www\.)?imkatconstruction\.com)?(\/[^"#?]+)"/)?.[1];
    const e = path && edited(path.replace(/^\/(?:sacramento|san-jose|bay-area|walnut-creek)\//, '/'));
    out += html.slice(done, m.index) + (e ? writeCard(card, e) : card);
    done = CARD.lastIndex = end;
  }
  return done ? out + html.slice(done) : html;
}
function writeCard(card, { was, now }) {
  const changed = projectChanges(was, now);
  const put = (re, to) => { card = card.replace(re, (all, a, b, c) => a + b.replace(/\S[\s\S]*\S|\S/, (t) => text(to(tidy(t)))) + c); };
  const p = (cls) => new RegExp(`(<div class="${cls}">[\\s\\S]*?<p>)([\\s\\S]*?)(</p>)`);
  // the cards say "Sacramento CA" and "2 Bedroom" where the page says "Sacramento" and "2"
  const part = (k) => (t) => (was[k] && t.includes(was[k]) ? t.replace(was[k], () => now[k]) : now[k]);
  const count = (k) => (t) => (/\d/.test(t) && /^\d/.test(now[k]) ? t.replace(/\d[\d,.]*/, () => now[k]) : now[k]);
  if (changed.includes('title')) {
    put(/(<h2 class="project-title">)([\s\S]*?)(<\/h2>)/, () => now.title);
    put(/(<h3 class="project-title-mg">\s*<a\b[^>]*>)([\s\S]*?)(<\/a>)/, () => now.title);
  }
  if (changed.includes('location')) for (const cls of ['project-location', 'project-location-mg']) put(p(cls), part('location'));
  [['area', 'project-area'], ['bedrooms', 'bedroom'], ['bathrooms', 'bathroom']].forEach(([k, cls], i) => {
    if (!changed.includes(k)) return;
    put(p(cls), count(k));
    let n = -1; // the small card's facts have no names, only an order
    card = card.replace(/(<span class="meta-item-mg">[\s\S]*?<\/svg>)([\s\S]*?)(<\/span>)/g, (all, a, b, c) => (++n === i ? a + b.replace(/\S[\s\S]*\S|\S/, (t) => text(count(k)(tidy(t)))) + c : all));
  });
  const photo = now.topPhotos[0];
  if (photo && was.topPhotos[0] && JSON.stringify(photo) !== JSON.stringify(was.topPhotos[0]))
    card = card.replace(/<img\b[^>]*>/g, (tag) => (fileOf(attr(tag, 'src')) === fileOf(was.topPhotos[0].url) ? newPhoto(tag, photo, photo.url === was.topPhotos[0].url) : tag));
  return card;
}
