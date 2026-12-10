import Script from 'next/script';
import { getShell, BASE_BODY_CLASS, SITE_URL, allPaths } from '@/lib/content';

const shell = getShell();

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'IMKAT Homes',
  icons: { icon: 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/02/01060205/imkat-logo.png' },
};

export const viewport = { width: 'device-width', initialScale: 1 };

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

const popupsHtml = Object.entries(shell.popups).map(([id, html]) => popupMarkup(id, html)).join('');

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <head>
        <link rel="preconnect" href="https://imkat-media.s3.amazonaws.com" />
        <link rel="stylesheet" href="/wp/css/global.css" />
        <link rel="stylesheet" href="/wp/css/fixes.css" />
      </head>
      <body className={BASE_BODY_CLASS}>
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>
        <div dangerouslySetInnerHTML={{ __html: shell.header }} />
        <main id="content">{children}</main>
        <div dangerouslySetInnerHTML={{ __html: shell.footer }} />
        <div id="imkat-popups" dangerouslySetInnerHTML={{ __html: popupsHtml }} />
        <script dangerouslySetInnerHTML={{ __html: `window.IMKAT_PATHS=${JSON.stringify(allPaths())};` }} />
        <Script src="https://code.jquery.com/jquery-3.7.1.min.js" strategy="afterInteractive" />
        <Script src="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js" strategy="lazyOnload" />
        <Script src="/wp/js/app.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
