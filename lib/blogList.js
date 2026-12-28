import fs from 'node:fs';
import path from 'node:path';
import { responsiveData } from '@/lib/images';
import { blogCategories, withBlogPosts } from '@/lib/data/postEdits';

// The blog page's post list used to be added by the browser only, so search engines found no links to the posts.
// This puts the first view ("All") into the page; app.js shows the same list and handles the filter buttons.
const EMPTY = '<div id="post-results"></div>';
const lists = {};

function load(wpBase) {
  const stored = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', wpBase, 'blog.json'), 'utf8'));
  const now = withBlogPosts(stored, wpBase === '/wp' ? 'main' : 'reno');
  // the filter button of a category added in the CMS (content/settings/blog-categories.json) that a post of this blog has
  const buttons = [...blogCategories()]
    .filter(([key]) => !(key in stored) && now[key])
    .map(([key, name]) => `<button data-term="${key}">${name.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</button>`)
    .join('');
  return { all: now.all?.replace(/>\s+</g, '> <').replace(/\s{2,}/g, ' ') || '', buttons };
}

export function postList(html, wpBase = '/wp') {
  if (!html.includes(EMPTY)) return html;
  lists[wpBase] ??= load(wpBase);
  const { all, buttons } = lists[wpBase];
  const names = blogCategories();
  return html
    // the button of a category that was removed in the CMS
    .replace(/<button data-term="([^"]*)">[\s\S]*?<\/button>\s*/g, (button, key) => (key === 'all' || key === 'featured' || names.has(key) ? button : ''))
    .replace('<button data-term="featured">', (featured) => buttons + featured)
    .replace(EMPTY, () => `<div id="post-results">${responsiveData(all)}</div>`);
}
