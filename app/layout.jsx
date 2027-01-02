import Script from 'next/script';
import CalculatorRuntime from '@/components/calculator/CalculatorRuntime';
import { cssHref } from '@/lib/backgrounds';
import { BASE_BODY_CLASS, SITE_URL, allPaths } from '@/lib/content';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'IMKAT Homes',
  icons: { icon: 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/02/01060205/imkat-logo.png' },
};

export const viewport = { width: 'device-width', initialScale: 1 };


export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <head>
        <link rel="preconnect" href="https://imkat-media.s3.amazonaws.com" />
        <link rel="stylesheet" href="/wp/css/fixes.css" />
        <link rel="stylesheet" href={cssHref('/wp/css/custom.css')} />
        <link rel="stylesheet" href={cssHref('/wp/css/site-extra.css')} />
      </head>
      <body className={BASE_BODY_CLASS} suppressHydrationWarning>
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>
        {children}
        {/* tags and lead attribution, before app.js reads it (public/wp/js/tracking.js) */}
        <Script src="/wp/js/tracking.js" strategy="afterInteractive" async={false} />
        <CalculatorRuntime />
        <script dangerouslySetInnerHTML={{ __html: `window.IMKAT_PATHS=${JSON.stringify(allPaths())};` }} />
        {/* async={false}: run in this order; slick fails without jQuery, and the model grids with it */}
        <Script src="https://code.jquery.com/jquery-3.7.1.min.js" strategy="afterInteractive" async={false} />
        <Script src="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js" strategy="afterInteractive" async={false} />
        {/* before app.js: it fills the next-event ticket and hides past events */}
        <Script src="/wp/js/site-extra.js" strategy="afterInteractive" async={false} />
        <Script src="/wp/js/app.js" strategy="afterInteractive" async={false} />
      </body>
    </html>
  );
}
