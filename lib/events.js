import fs from 'node:fs';
import path from 'node:path';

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
