import fs from 'node:fs';
import path from 'node:path';
import { responsiveData } from '@/lib/images';
import { withBlogPosts } from '@/lib/data/postEdits';

// The blog page's post list used to be added by the browser only, so search engines found no links to the posts.
// This puts the first view ("All") into the page; app.js shows the same list and handles the filter buttons.
const EMPTY = '<div id="post-results"></div>';
const lists = {};

export function postList(html, wpBase = '/wp') {
  if (!html.includes(EMPTY)) return html;
  lists[wpBase] ??= withBlogPosts(JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', wpBase, 'blog.json'), 'utf8')), wpBase === '/wp' ? 'main' : 'reno').all?.replace(/>\s+</g, '> <').replace(/\s{2,}/g, ' ') || '';
  return html.replace(EMPTY, () => `<div id="post-results">${responsiveData(lists[wpBase])}</div>`);
}
