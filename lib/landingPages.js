import { homeReviews } from '@/lib/reviews';
import fs from 'node:fs';
import path from 'node:path';
import cityPages from '@/content/landing/city-pages.json';
import generalPages from '@/content/landing/general-pages.json';
import singlePages from '@/content/landing/single-pages.json';
import { withMainPhone } from '@/lib/text/phone';

const LANDING_DIR = path.join(process.cwd(), 'content', 'landing');

// Shared Elementor stylesheets used by the city landing pages (Step 1).
// Each page adds its own post-<id>.css in buildLandingPages().
const CITY_LP_CSS = [
  '/wp/css/f/ent-themes-hello-elementor-child-css-adu-custom-sections-css.css',
  '/wp/css/f/themes-hello-elementor-child-css-adu-elementor-templates-css.css',
  '/wp/css/f/s-1-google-fonts-css-c-8-9-d501f704b347b9d998be3834b1592-css.css',
  '/wp/css/f/s-1-google-fonts-css-6-8-9-2428ab341d4be377b0748e6fb4512-css.css',
  '/wp/css/f/wp-content-uploads-elementor-css-post-959-css.css',
  '/wp/landing/css/widget-spacer.min.css',
  '/wp/landing/css/widget-divider.min.css',
  '/wp/landing/css/custom-widget-accordion.min.css',
  '/wp/landing/css/city-lp-inline.css',
];

const finish = (html) => html.replaceAll('{{REVIEWS}}', homeReviews);

const GENERAL_LP_CSS = [
  '/wp/css/f/ent-themes-hello-elementor-child-css-adu-custom-sections-css.css',
  '/wp/css/f/themes-hello-elementor-child-css-adu-elementor-templates-css.css',
  '/wp/css/f/s-1-google-fonts-css-c-8-9-d501f704b347b9d998be3834b1592-css.css',
  '/wp/css/f/s-1-google-fonts-css-6-8-9-2428ab341d4be377b0748e6fb4512-css.css',
  '/wp/css/f/gins-elementor-assets-lib-animations-styles-fadeinup-min-css.css',
  '/wp/landing/css/widget-spacer.min.css',
  '/wp/landing/css/widget-divider.min.css',
  '/wp/landing/css/custom-widget-accordion.min.css',
  '/wp/css/f/s-1-google-fonts-css-d-3-3-abfa35f1abd3d4b0ff3ebe4b11ac3-css.css',
  '/wp/landing/css/widget-off-canvas.min.css',
];

const BASE_LP_CSS = [
  '/wp/css/f/ent-themes-hello-elementor-child-css-adu-custom-sections-css.css',
  '/wp/css/f/themes-hello-elementor-child-css-adu-elementor-templates-css.css',
  '/wp/css/f/s-1-google-fonts-css-c-8-9-d501f704b347b9d998be3834b1592-css.css',
  '/wp/css/f/s-1-google-fonts-css-6-8-9-2428ab341d4be377b0748e6fb4512-css.css',
];

/**
 * Builds the ad landing pages (task C7, docs/landing-pages.md).
 * Step 1: 14 city pages, drawn by components/templates/LandingTemplate.tsx. Step 2: 4 general canvas pages. Step 3: 8 single pages.
 */
export function buildLandingPages() {
  const popup30852 = withMainPhone(fs.readFileSync(path.join(LANDING_DIR, 'popups', '30852.html'), 'utf8'));
  const popup26482 = withMainPhone(fs.readFileSync(path.join(LANDING_DIR, 'popups', '26482.html'), 'utf8'));
  const pages = {};
  const popups = { '30852': popup30852, '26482': popup26482 };
  // Single space is truthy so WpPage.jsx renders empty header/footer instead of falling back to h959/f759.
  const parts = { empty: ' ' };

  for (const entry of withMainPhone(cityPages)) {
    const css = [...CITY_LP_CSS, `/wp/landing/css/post-${entry.postId}.css`, ...(entry.layout.longEstimateForm ? ['/wp/landing/css/post-30852.css', '/wp/landing/css/fadeIn.min.css'] : [])];
    const pagePopups = entry.layout.longEstimateForm ? ['6531', '128', '30852'] : ['6531', '128'];
    pages[entry.path] = {
      id: `extra:${entry.path}`,
      site: 'main',
      wpBase: '/wp',
      globalCss: '/wp/css/global.css',
      title: entry.title,
      description: entry.description,
      ogImage: entry.ogImage || entry.mapImage.src,
      robots: entry.robots || 'nofollow, noindex',
      schema: [],
      bodyClass: `wp-singular page-template page-template-elementor_header_footer page page-id-${entry.postId} elementor-page elementor-page-${entry.postId}`,
      css,
      header: 'h959',
      footer: 'f759',
      popups: pagePopups,
      // drawn by components/templates/LandingTemplate.tsx (content/templates/landing-page.json)
      template: { type: 'landing', path: entry.path },
    };
  }

  for (const entry of withMainPhone(generalPages)) {
    const htmlPath = path.join(LANDING_DIR, 'general', `${entry.id}.html`);
    pages[entry.path] = {
      id: `extra:${entry.path}`,
      site: 'main',
      wpBase: '/wp',
      globalCss: '/wp/css/global.css',
      title: entry.title,
      description: entry.description,
      ogImage: entry.ogImage || '',
      robots: entry.robots || 'follow, noindex',
      schema: [],
      bodyClass: `wp-singular page-template page-template-elementor_canvas page page-id-${entry.postId} elementor-template-canvas elementor-page elementor-page-${entry.postId}`,
      css: [...GENERAL_LP_CSS, entry.css],
      header: 'empty',
      footer: 'empty',
      popups: ['6531'],
      html: () => finish(withMainPhone(fs.readFileSync(htmlPath, 'utf8'))),
    };
  }

  for (const entry of withMainPhone(singlePages)) {
    const htmlPath = path.join(LANDING_DIR, 'single', `${entry.id}.html`);
    const isCanvas = entry.header === 'empty';
    const tplClass = isCanvas ? 'page-template-elementor_canvas elementor-template-canvas' : 'page-template-elementor_header_footer';
    pages[entry.path] = {
      id: `extra:${entry.path}`,
      site: 'main',
      wpBase: '/wp',
      globalCss: '/wp/css/global.css',
      title: entry.title,
      description: entry.description,
      ogImage: entry.ogImage || '',
      robots: entry.robots || 'follow, noindex',
      schema: [],
      bodyClass: `wp-singular page-template ${tplClass} page page-id-${entry.postId} elementor-page elementor-page-${entry.postId}`,
      css: [...BASE_LP_CSS, ...entry.css],
      header: entry.header,
      footer: entry.footer,
      popups: entry.popups,
      html: () => finish(withMainPhone(fs.readFileSync(htmlPath, 'utf8'))),
    };
  }

  return { pages, popups, parts };
}
