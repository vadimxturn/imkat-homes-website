import { cssHref } from '@/lib/backgrounds';

interface PageAssetsProps {
  /** Hero photo to fetch first on phones and on desktops */
  heroPhone?: string;
  heroDesktop?: string;
  /** Stylesheets of this page, and the shared one of its site (main or /reno/) */
  css: string[];
  globalCss: string;
  /** Classes the page's styles expect on <body> */
  bodyClass: string;
}

/** Hero preloads, the page's stylesheets, and its body classes, set before anything is drawn so the page does not jump. */
export default function PageAssets({ heroPhone, heroDesktop, css, globalCss, bodyClass }: PageAssetsProps) {
  return (
    <>
      {heroPhone && <link rel="preload" as="image" href={heroPhone} media="(max-width:767px)" fetchPriority="high" />}
      {heroDesktop && <link rel="preload" as="image" href={heroDesktop} media="(min-width:1025px)" fetchPriority="high" />}
      {css.map((href) => (
        <link key={href} rel="stylesheet" href={cssHref(href)} precedence="page" />
      ))}
      {/* each site (main, /reno/) has its own shared Elementor/theme CSS */}
      <link rel="stylesheet" href={cssHref(globalCss)} precedence="site" />
      <script dangerouslySetInnerHTML={{ __html: `document.body.classList.add(...${JSON.stringify((bodyClass || '').split(/\s+/).filter(Boolean))})` }} />
    </>
  );
}
