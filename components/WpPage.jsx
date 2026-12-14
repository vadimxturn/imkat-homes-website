import { pageHtml, getPage, getShell, allPaths, SITE_URL } from '@/lib/content';
import { withAlt, fixCopy, localLinks, localMedia, nameLinks, oneRating, singleH1 } from '@/lib/seo';
import { linkSvgs } from '@/lib/svg';
import { responsive, MENU } from '@/lib/images';

const shell = getShell();
// left over from the old WordPress cache plugin: it gives whole sections no height until they are drawn, so the page jumps
const LAZY_RENDER = / data-wpr-lazyrender(="[^"]*")?/g;
// Elementor hides the background photos of sections further down until its own script marks them as loaded.
// That script is not used here, so every section is marked from the start.
const showPhotos = (html) => html.replace(/class="((?:[^"]* )?e-con(?: [^"]*)?)"/g, (all, c) => (/(^| )e-lazyloaded( |$)/.test(c) ? all : `class="${c} e-lazyloaded"`));
const PATHS = new Set(allPaths());
const named = (html) => nameLinks(html, (p) => getPage(p)?.title);

// The short project list on phones ended in a "Load more" button that needed WordPress; it now leads to all projects
const moreProjects = (html, site) => {
  if (!html.includes('id="projects-mobile-grid-list"')) return html;
  const href = PATHS.has(`/${site}/adu-projects/`) ? `/${site}/adu-projects/` : '/adu-projects/';
  return html.replace(/<button\b[^>]*class="load-more-mg-btn"[^>]*>[\s\S]*?<\/button>/g, `<a class="load-more-mg-btn" href="${href}">See all projects</a>`);
};

// the Reno menu is a popup with a call button
const officeNumber = (html) => html.replace(/916-702-7802/g, '775-525-9346').replace(/\(916\) 702-7802/g, '(775) 525-9346');

function popupMarkup(id, content) {
  // popups and page forms reuse the same field ids, and a label works on the first match in the page: without
  // this, tapping an option in one form ticks it in another. Text field ids stay, the form CSS uses them.
  const html = content.replace(/(\s(?:id|for)=["'])(form-field-[\w-]+-\d+["'])/g, `$1popup-${id}-$2`);
  return (
    `<div class="dialog-widget dialog-lightbox-widget dialog-type-buttons dialog-type-lightbox elementor-popup-modal" id="elementor-popup-modal-${id}" aria-modal="true" role="document" tabindex="0" style="display:none">` +
    `<div class="dialog-widget-content dialog-lightbox-widget-content animated">` +
    `<a role="button" tabindex="0" aria-label="Close" href="#" class="dialog-close-button dialog-lightbox-close-button"><i class="eicon-close"></i></a>` +
    `<div class="dialog-header dialog-lightbox-header"></div>` +
    `<div class="dialog-message dialog-lightbox-message">${showPhotos(html)}</div>` +
    `<div class="dialog-buttons-wrapper dialog-lightbox-buttons-wrapper"></div></div></div>`
  );
}

/**
 * Renders one page exactly as designed in WordPress/Elementor:
 * the page's own header variant, markup, footer and the stylesheets it used on the live site.
 */
export default function WpPage({ page, html: htmlOverride }) {
  const reno = page.site === 'reno' || /^extra:\/reno\//.test(page.id);
  const rated = reno ? (h) => h : oneRating;
  const html = showPhotos(moreProjects(rated(named(responsive(singleH1(localLinks(withAlt(fixCopy(localMedia(htmlOverride ?? pageHtml(page.id)))), PATHS))))), reno ? 'reno' : page.site).replace(LAZY_RENDER, ''));
  // app.js adds this class to the header after load; having it from the start stops the page from jumping
  const header = named(responsive(shell.parts[page.header] || shell.parts.h959 || '', MENU)).replace(/\bshe-header-yes\b(?! she-header-transparent-yes)/g, 'she-header-yes she-header-transparent-yes');
  const footer = showPhotos(named(linkSvgs(shell.parts[page.footer] || shell.parts.f759 || '')));
  return (
    <>
      {page.css.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="page" />
      ))}
      {/* each site (main, /reno/) has its own shared Elementor/theme CSS */}
      <link rel="stylesheet" href={page.globalCss || '/wp/css/global.css'} precedence="site" />
      {/* page styles depend on these body classes; set before anything is drawn so the page does not jump */}
      <script dangerouslySetInnerHTML={{ __html: `document.body.classList.add(...${JSON.stringify((page.bodyClass || '').split(/\s+/).filter(Boolean))})` }} />
      <div className="wp-header" dangerouslySetInnerHTML={{ __html: header }} />
      <main id="content" className="wp-page" data-body-class={page.bodyClass} data-wp-base={page.wpBase || '/wp'} dangerouslySetInnerHTML={{ __html: html }} />
      <div className="wp-footer" dangerouslySetInnerHTML={{ __html: footer }} />
      {/* only the popups this page can open, like the live WordPress page */}
      <div id="imkat-popups" dangerouslySetInnerHTML={{ __html: (page.popups || Object.keys(shell.popups)).filter((id) => shell.popups[id]).map((id) => popupMarkup(id.split(':').pop(), linkSvgs(reno ? officeNumber(shell.popups[id]) : shell.popups[id]))).join('') }} />
      {page.schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: localMedia(s, SITE_URL) }} />
      ))}
    </>
  );
}
