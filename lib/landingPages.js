import fs from 'node:fs';
import path from 'node:path';
import cityPages from '@/content/landing/city-pages.json';

const LANDING_DIR = path.join(process.cwd(), 'content', 'landing');

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Shared Elementor stylesheets used by the city landing pages (Step 1).
// post-31409.css is the Stockton capture stylesheet and carries the mobile eyebrow ordering rules.
const CITY_LP_CSS = [
  '/wp/css/f/ent-themes-hello-elementor-child-css-adu-custom-sections-css.css',
  '/wp/css/f/themes-hello-elementor-child-css-adu-elementor-templates-css.css',
  '/wp/css/f/s-1-google-fonts-css-c-8-9-d501f704b347b9d998be3834b1592-css.css',
  '/wp/css/f/s-1-google-fonts-css-6-8-9-2428ab341d4be377b0748e6fb4512-css.css',
  '/wp/css/f/wp-content-uploads-elementor-css-post-959-css.css',
  '/wp/landing/css/widget-spacer.min.css',
  '/wp/landing/css/widget-divider.min.css',
  '/wp/landing/css/custom-widget-accordion.min.css',
  '/wp/landing/css/post-31409.css',
  '/wp/landing/css/city-lp-inline.css',
];

function mapImageHtml(img) {
  return `<img decoding="async" alt="${esc(img.alt)}" class="${esc(img.class)}" height="${img.height}" sizes="${esc(img.sizes)}" src="${esc(img.src)}" srcset="${esc(img.srcset)}" width="${img.width}">`;
}

function renderCityLanding(entry, template) {
  let html = template
    .replaceAll('{{CITY}}', esc(entry.city))
    .replaceAll('{{MAP_IMAGE}}', mapImageHtml(entry.mapImage));
  for (let i = 0; i < 5; i++) {
    html = html.replaceAll(`{{NEARBY_${i}}}`, esc(entry.nearby[i] || ''));
  }
  return html;
}

/**
 * Builds the ad landing pages (task C7, docs/landing-pages.md).
 * Currently includes Step 1 starter pages: /stockton/ and /santa-cruz/.
 */
export function buildLandingPages() {
  const templatePath = path.join(LANDING_DIR, 'templates', 'city-lp.html');
  const template = fs.readFileSync(templatePath, 'utf8');
  const pages = {};

  for (const entry of cityPages) {
    pages[entry.path] = {
      id: `extra:${entry.path}`,
      site: 'main',
      wpBase: '/wp',
      globalCss: '/wp/css/global.css',
      title: entry.title,
      description: entry.description,
      ogImage: entry.mapImage.src,
      robots: entry.robots || 'nofollow, noindex',
      schema: [],
      bodyClass: `wp-singular page-template page-template-elementor_header_footer page page-id-${entry.postId} elementor-page elementor-page-${entry.postId}`,
      css: CITY_LP_CSS,
      header: 'h959',
      footer: 'f759',
      popups: ['6531', '128'],
      html: () => renderCityLanding(entry, template),
    };
  }

  return pages;
}
