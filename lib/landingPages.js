import fs from 'node:fs';
import path from 'node:path';
import cityPages from '@/content/landing/city-pages.json';
import generalPages from '@/content/landing/general-pages.json';
import singlePages from '@/content/landing/single-pages.json';
import pillLabels from '@/content/landing/templates/pill-labels.json';

const LANDING_DIR = path.join(process.cwd(), 'content', 'landing');

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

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

const POPUP_6531_ACTION = 'eyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D';
const POPUP_30852_ACTION = 'eyJpZCI6ICIzMDg1MiIsICJ0b2dnbGUiOiBmYWxzZX0=';

function mapImageHtml(img) {
  const srcset = img.srcset ? ` srcset="${esc(img.srcset)}"` : '';
  return `<img decoding="async" alt="${esc(img.alt)}" class="${esc(img.class)}" height="${img.height}" sizes="${esc(img.sizes)}" src="${esc(img.src)}"${srcset} width="${img.width}">`;
}

function areaHtml({ id, name, hideOnPhone }) {
  return `<div class="elementor-element elementor-element-${id} elementor-widget__width-auto${hideOnPhone ? ' elementor-hidden-mobile' : ''} elementor-widget elementor-widget-heading" data-id="${id}" data-element_type="widget" data-widget_type="heading.default">
<div class="elementor-heading-title elementor-size-default">${esc(name)}</div></div>`;
}

// Show or hide an element on this city's page, as its live page does.
function setVisibility(html, id, { add = [], remove = [] }) {
  return html.replace(new RegExp(`class="(elementor-element elementor-element-${id} [^"]*)"`), (m, classes) =>
    `class="${[...classes.split(' ').filter((c) => !remove.includes(c)), ...add].join(' ')}"`);
}

function renderCityLanding(entry, template) {
  let html = template;
  // lines that are worded differently on this city's live page
  for (const [from, to] of Object.entries(entry.text)) {
    if (!html.includes(from)) console.warn(`lib/landingPages.js: city-lp.html no longer contains "${from}" (${entry.path})`);
    html = html.replaceAll(from, () => to);
  }
  for (const [id, change] of Object.entries(entry.visibility || {})) html = setVisibility(html, id, change);
  // 12 of the 14 live pages show three section labels as gold pills
  for (const [id, label] of entry.pillLabels ? Object.entries(pillLabels) : []) {
    html = html.replace(new RegExp(`<div class="elementor-element elementor-element-${id} [\\s\\S]*?</div>\\s*</div>\\n?`), () => label);
  }
  html = html
    .replaceAll('31409', entry.postId) // the template is the Stockton page; its stylesheet is scoped to this id
    .replaceAll('{{CITY}}', () => esc(entry.city))
    .replaceAll('{{MAP_IMAGE}}', () => mapImageHtml(entry.mapImage))
    .replaceAll('{{AREAS}}', () => entry.areas.map(areaHtml).join('\n'));
  if (entry.usePopup30852) {
    // Only adu-sacramento carries popup 30852 ("ADU Landing Estimate" with extra fields),
    // wired to the 5th CTA button (index 4, matching the live capture).
    let n = 0;
    html = html.replaceAll(POPUP_6531_ACTION, (match) => (n++ === 4 ? POPUP_30852_ACTION : match));
  }
  return html;
}

// The live pages load their Google reviews from an outside widget. Here the same slot shows the reviews
// from our own home page, so they are updated in one place.
function homeReviews() {
  const home = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', 'home.html'), 'utf8');
  const start = home.indexOf('<div class="imk-rev__wall"');
  const end = home.indexOf('</section>', start);
  if (start < 0 || end < 0) {
    console.warn('lib/landingPages.js: no reviews found in content/wp/html/home.html');
    return '';
  }
  return `<div class="imk-rev imk-rev--landing" style="padding:0;background:none">${home.slice(start, end)}</div>`;
}

// Elementor hides background pictures below the top of the page until its own script marks a section as loaded.
// That script is not used here, so the sections are marked from the start, like the other captured pages.
const finish = (html) => html
  .replaceAll('{{REVIEWS}}', homeReviews)
  .replace(/(class="(?:[^"]* )?e-con)(?=[ "])/g, '$1 e-lazyloaded');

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
 * Includes Step 1 (14 city pages), Step 2 (4 general canvas pages), and Step 3 (8 single pages).
 */
export function buildLandingPages() {
  const templatePath = path.join(LANDING_DIR, 'templates', 'city-lp.html');
  const template = fs.readFileSync(templatePath, 'utf8');
  const popup30852 = fs.readFileSync(path.join(LANDING_DIR, 'popups', '30852.html'), 'utf8');
  const popup26482 = fs.readFileSync(path.join(LANDING_DIR, 'popups', '26482.html'), 'utf8');
  const pages = {};
  const popups = { '30852': popup30852, '26482': popup26482 };
  // Single space is truthy so WpPage.jsx renders empty header/footer instead of falling back to h959/f759.
  const parts = { empty: ' ' };

  for (const entry of cityPages) {
    const css = [...CITY_LP_CSS, `/wp/landing/css/post-${entry.postId}.css`, ...(entry.usePopup30852 ? ['/wp/landing/css/post-30852.css', '/wp/landing/css/fadeIn.min.css'] : [])];
    const pagePopups = entry.usePopup30852 ? ['6531', '128', '30852'] : ['6531', '128'];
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
      css,
      header: 'h959',
      footer: 'f759',
      popups: pagePopups,
      html: () => finish(renderCityLanding(entry, template)),
    };
  }

  for (const entry of generalPages) {
    const htmlPath = path.join(LANDING_DIR, 'general', `${entry.id}.html`);
    pages[entry.path] = {
      id: `extra:${entry.path}`,
      site: 'main',
      wpBase: '/wp',
      globalCss: '/wp/css/global.css',
      title: entry.title,
      description: entry.description,
      ogImage: '',
      robots: entry.robots || 'follow, noindex',
      schema: [],
      bodyClass: `wp-singular page-template page-template-elementor_canvas page page-id-${entry.postId} elementor-template-canvas elementor-page elementor-page-${entry.postId}`,
      css: [...GENERAL_LP_CSS, entry.css],
      header: 'empty',
      footer: 'empty',
      popups: ['6531'],
      html: () => finish(fs.readFileSync(htmlPath, 'utf8')),
    };
  }

  for (const entry of singlePages) {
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
      ogImage: '',
      robots: entry.robots || 'follow, noindex',
      schema: [],
      bodyClass: `wp-singular page-template ${tplClass} page page-id-${entry.postId} elementor-page elementor-page-${entry.postId}`,
      css: [...BASE_LP_CSS, ...entry.css],
      header: entry.header,
      footer: entry.footer,
      popups: entry.popups,
      html: () => finish(fs.readFileSync(htmlPath, 'utf8')),
    };
  }

  return { pages, popups, parts };
}
