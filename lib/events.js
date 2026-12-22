import fs from 'node:fs';
import path from 'node:path';
import { upcomingNewEvents } from '@/lib/data/newEntries';
import { getSite } from '@/lib/data/sites';

// The "Find an ADU Event Near You" section shows the same cards as /events/ (content/wp/html/events.html), so a new
// event is added in one place. Events that are over are hidden in the browser (public/wp/js/site-extra.js).
const GRID = '<div class="events-grid">';

function grid(html) {
  const start = html.indexOf(GRID);
  if (start < 0) return null;
  const tag = /<(\/?)div\b[^>]*>/g;
  tag.lastIndex = start;
  // commented-out tags in the captured cards do not count
  const clean = html.replace(/<!--[\s\S]*?-->/g, (c) => ' '.repeat(c.length));
  let depth = 0;
  for (let m; (m = tag.exec(clean)); ) {
    depth += m[1] ? -1 : 1;
    if (!depth) return [start, tag.lastIndex];
  }
  return null;
}

export function withEvents(id, html) {
  if (id !== 'open-event') return html;
  const source = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', 'events.html'), 'utf8');
  const from = grid(source);
  const to = grid(html);
  return from && to ? html.slice(0, to[0]) + source.slice(...from) + html.slice(to[1]) : html;
}

// ---------- pages of single events ----------
// After the event the page says so and leads to the next one, instead of taking reservations. The built page is right
// for events that are already over; for an event that passes between two builds, site-extra.js adds the class "is-past".
// The event template (components/sections/event/) draws the same parts; eventPage() still fixes the one event page
// that is captured HTML (/events/duplex-adu-open-house/, content/extra/).
const OPEN = '<section class="imk-ev">';
const DATE = /data-id="fb2ed63"><span class="elementor-icon-box-title">([^<]+)</;
export const EVENT_CSS = `
.imk-ev:not(.is-past) .imk-ev__past { display: none !important; }
.imk-ev.is-past .imk-ev__card.imk-ev__past { display: block; }
.imk-ev.is-past #rsvp, .imk-ev.is-past .imk-ev__bar, .imk-ev.is-past .imk-ev__eyebrow:not(.imk-ev__past) { display: none !important; }
.imk-ev.is-past .imk-ev__eyebrow.imk-ev__past { display: inline-flex; }
.imk-ev__next { display: block; margin: 0 0 18px; padding: 16px; border-radius: 14px; background: #fff; color: #0F0F0F !important; text-decoration: none; }
.imk-ev__next[hidden] { display: none; }
.imk-ev__next small { display: block; margin-bottom: 4px; color: #8A6A3F; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
.imk-ev__next b { display: block; font-size: 17px; font-weight: 600; line-height: 1.35; }
.imk-ev__next span { display: block; margin-top: 4px; color: #6B6B6B; font-size: 14px; line-height: 1.5; }
.imk-ev__past a.imk-ev__submit { margin-top: 0; text-decoration: none; }
.imk-ev__past .imk-ev__fine a { color: #0F0F0F; font-weight: 600; text-decoration: underline; }
`;

// The end of the day in California, where the events are held
export const isOver = (date) => {
  const d = new Date(`${date.trim()} 23:59:59 GMT-0800`);
  return !isNaN(d) && d < new Date();
};

const escape = (s) => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;');

/** The "This event is over" card, with a link to the next event that site-extra.js fills in */
export function pastCard(date, reno) {
  // Reno's own list only when an event made in the CMS is still to come there; otherwise it is empty
  const list = reno && upcomingNewEvents('reno').length ? '/reno/events/' : '/events/';
  const { phone } = getSite(reno ? 'reno' : 'main');
  return (
    '<div class="imk-ev__card imk-ev__past"><h2 class="imk-ev__card-title">This event is over</h2>' +
    `<p class="imk-ev__card-text">It took place on ${escape(date)}. We hold open houses and meetups regularly.</p>` +
    `<a class="imk-ev__next" data-imk-ev-next="${list}" href="${list}" hidden><small>Next event</small><b></b><span></span></a>` +
    `<a class="imk-ev__submit" href="${list}">See upcoming events</a>` +
    `<p class="imk-ev__fine">Questions? Call <a href="tel:${phone.e164}">${phone.display}</a></p></div>`
  );
}

export function eventPage(html, reno) {
  const at = html.indexOf(OPEN);
  const date = html.match(DATE)?.[1]?.trim();
  if (at < 0 || !date) return html;
  return (
    html.slice(0, at) + `<style>${EVENT_CSS}</style>` +
    html
      .slice(at)
      .replace(OPEN, `<section class="imk-ev${isOver(date) ? ' is-past' : ''}" data-imk-date="${date}">`)
      .replace(/(<p class="imk-ev__eyebrow)("><span><\/span>)[^<]*<\/p>/, (all, a, b) => `${all}${a} imk-ev__past${b}Past event</p>`)
      .replace('<aside class="imk-ev__aside">', (all) => all + pastCard(date, reno))
  );
}
