import { pageHtml, getShell, allPaths, SITE_URL } from '@/lib/content';
import { withAlt, fixCopy, localLinks, localMedia, singleH1 } from '@/lib/seo';
import { linkSvgs } from '@/lib/svg';

const shell = getShell();
const PATHS = new Set(allPaths());

function popupMarkup(id, html) {
  return (
    `<div class="dialog-widget dialog-lightbox-widget dialog-type-buttons dialog-type-lightbox elementor-popup-modal" id="elementor-popup-modal-${id}" aria-modal="true" role="document" tabindex="0" style="display:none">` +
    `<div class="dialog-widget-content dialog-lightbox-widget-content animated">` +
    `<a role="button" tabindex="0" aria-label="Close" href="#" class="dialog-close-button dialog-lightbox-close-button"><i class="eicon-close"></i></a>` +
    `<div class="dialog-header dialog-lightbox-header"></div>` +
    `<div class="dialog-message dialog-lightbox-message">${html}</div>` +
    `<div class="dialog-buttons-wrapper dialog-lightbox-buttons-wrapper"></div></div></div>`
  );
}

/**
 * Renders one page exactly as designed in WordPress/Elementor:
 * the page's own header variant, markup, footer and the stylesheets it used on the live site.
 */
export default function WpPage({ page, html: htmlOverride }) {
  const html = singleH1(localLinks(withAlt(fixCopy(localMedia(htmlOverride ?? pageHtml(page.id)))), PATHS));
  const header = shell.parts[page.header] || shell.parts.h959 || '';
  const footer = linkSvgs(shell.parts[page.footer] || shell.parts.f759 || '');
  return (
    <>
      {page.css.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="page" />
      ))}
      {/* each site (main, /reno/) has its own shared Elementor/theme CSS */}
      <link rel="stylesheet" href={page.globalCss || '/wp/css/global.css'} precedence="site" />
      <div className="wp-header" dangerouslySetInnerHTML={{ __html: header }} />
      <main id="content" className="wp-page" data-body-class={page.bodyClass} data-wp-base={page.wpBase || '/wp'} dangerouslySetInnerHTML={{ __html: html }} />
      <div className="wp-footer" dangerouslySetInnerHTML={{ __html: footer }} />
      {/* only the popups this page can open, like the live WordPress page */}
      <div id="imkat-popups" dangerouslySetInnerHTML={{ __html: (page.popups || Object.keys(shell.popups)).filter((id) => shell.popups[id]).map((id) => popupMarkup(id.split(':').pop(), linkSvgs(shell.popups[id]))).join('') }} />
      {page.schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: localMedia(s, SITE_URL) }} />
      ))}
    </>
  );
}
