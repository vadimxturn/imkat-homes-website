import fs from 'node:fs';
import path from 'node:path';
import copy from '@/content/extra/reno-services.json';
import cards from '@/public/wp/reno/cards.json';
import { isTakenOff } from '@/lib/takenOff.mjs';
import { withMainPhone } from '@/lib/text/phone';

// Nevada versions of redesigned service pages (/reno/adu-finance/ and so on). The layout is the main site's page;
// content/extra/reno-services.json maps each California line to the Nevada copy from the captured /reno/ page.
// If the main page's wording changes, the build warns so the Nevada line can be updated too.
const read = (id) => withMainPhone(fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', id + '.html'), 'utf8'));
const ENTITIES = { amp: '&', nbsp: ' ', quot: '"', '#39': "'", '#x27': "'", lt: '<', gt: '>' };
const plain = (s) => s.replace(/&(#?\w+);/g, (all, e) => ENTITIES[e] ?? all).replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const NEVADA = `url(data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -3 103 147"><path d="M0 0H93V116L82 118L84 140L0 60Z" fill="#D7B285" fill-opacity=".35" stroke="#B98F5E" stroke-width="1.5" stroke-linejoin="round"/><circle cx="5" cy="49" r="4" fill="#0F0F0F"/><text x="13" y="53" font-family="Arial" font-size="11" fill="#0F0F0F">Reno</text></svg>').replace(/[()']/g, (c) => '%' + c.charCodeAt(0).toString(16))})`;

// the whole <div ...>...</div> that starts at `start`
function divEnd(html, start) {
  const tag = /<(\/?)div\b[^>]*>/g;
  tag.lastIndex = start;
  let depth = 0;
  for (let m; (m = tag.exec(html)); ) {
    depth += m[1] ? -1 : 1;
    if (!depth) return tag.lastIndex;
  }
  return -1;
}
function replaceDiv(html, opening, make) {
  const start = html.search(opening);
  const end = start < 0 ? -1 : divEnd(html, start);
  return end < 0 ? html : html.slice(0, start) + make(html.slice(start, end)) + html.slice(end);
}

function regions(cities) {
  const groups = {};
  for (const [p, c] of Object.entries(cities)) (groups[c.county === c.name ? 'Carson City' : `${c.county} County`] ??= []).push([p, c.name]);
  return `<div class="imk-regions">${Object.entries(groups)
    .sort((a, b) => b[1].length - a[1].length)
    .map(([name, list]) => `<div class="imk-region"><h3>${name}</h3><ul>${list.map(([p, n]) => `<li><a href="${p}">${n}</a></li>`).join('')}</ul></div>`)
    .join('')}</div>`;
}

function render(p, main, captured, pages, cities) {
  const text = copy[p];
  const used = new Set();
  let html = read(main.id);

  // projects and areas from the Nevada site
  html = replaceDiv(html, /<div class="projects-mobile-grid-container"/, () => '');
  html = replaceDiv(html, /<div class="projects-wrapper"/, () => `<div class="projects-wrapper">${cards.projects.filter((x) => !isTakenOff(x.href)).slice(0, 6).map((x) => x.html).join('')}</div>`);
  html = replaceDiv(html, /<div class="imk-regions"/, () => regions(cities));
  // the California rating, share of California homes and FAQ do not apply; the Nevada page has its own FAQ
  html = html.replace(/<a class="imk-rev__badge"[\s\S]*?<\/a>/, '').replace(/<li><strong>1 in 5<\/strong>[\s\S]*?<\/li>/, '');
  const faq = read(captured.id).match(/<section[^>]*class="imk-faq"[\s\S]*?<\/section>/)?.[0] || '';
  html = html.replace(/<section[^>]*class="imk-faq"[\s\S]*?<\/section>/, () => faq);

  html = html
    .split(/(<(?:script|style|svg)\b[\s\S]*?<\/(?:script|style|svg)>|<[^>]+>)/)
    .map((part, i) => {
      if (i % 2 || !part.trim()) return part;
      const key = plain(part);
      if (!(key in text)) return part;
      used.add(key);
      return part.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => a + esc(text[key]) + b);
    })
    .join('');
  for (const key of Object.keys(text)) if (!used.has(key)) console.warn(`lib/renoServices.js: ${p} no longer contains "${key.slice(0, 70)}"`);

  // finance card: a Nevada outline with Reno marked, instead of the US map that highlights California
  html = html.replace(/<div (class="[^"]*elementor-element-922f982\b)/, `<div style="background:#FAF8F3 ${NEVADA} no-repeat right 28px top 20px/auto 58%" $1`);

  // calculator starts on Washoe County
  html = html.replace(/(<select[^>]*data-county[^>]*>)([\s\S]*?)(<\/select>)/g, (_, open, options, close) =>
    open + options.replace(/ selected(="[^"]*")?/g, '').replace(/<option([^>]*>\s*Washoe)/, '<option selected=""$1') + close);

  // stay on the Nevada site wherever it has the page
  return html.replace(/href="(\/[^"#?]*)/g, (all, q) => (!q.startsWith('/reno/') && pages['/reno' + q] ? `href="/reno${q}` : all));
}

const name = (href) => href.split('/').pop();
const isPageCss = (href) => /\/css\/p\//.test(href);

export function buildRenoServices(pages, cities) {
  return Object.fromEntries(
    Object.keys(copy).filter((p) => pages[p] && pages[p.slice(5)]).map((p) => {
      const captured = pages[p];
      const main = pages[p.slice(5)];
      // the layout's own stylesheets, plus the Nevada header and footer styles
      const own = captured.css.filter((h) => !isPageCss(h));
      const layout = main.css.filter((h) => isPageCss(h) || !own.some((o) => name(o) === name(h) || name(o).replace(/^.*(post-\d+-css\.css)$/, '$1') === name(h).replace(/^.*(post-\d+-css\.css)$/, '$1')));
      return [p, { ...captured, id: `extra:${p}`, css: [...own, ...layout], bodyClass: main.bodyClass, html: () => render(p, main, captured, pages, cities) }];
    }),
  );
}
