import { pageHtml, getShell } from '@/lib/content';

const shell = getShell();

/**
 * Renders one page exactly as designed in WordPress/Elementor:
 * the page's own header variant, markup, footer and the stylesheets it used on the live site.
 */
export default function WpPage({ page }) {
  const html = pageHtml(page.id);
  const header = shell.parts[page.header] || shell.parts.h959 || '';
  const footer = shell.parts[page.footer] || shell.parts.f759 || '';
  return (
    <>
      {page.css.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="page" />
      ))}
      <div className="wp-header" dangerouslySetInnerHTML={{ __html: header }} />
      <main id="content" className="wp-page" data-body-class={page.bodyClass} dangerouslySetInnerHTML={{ __html: html }} />
      <div className="wp-footer" dangerouslySetInnerHTML={{ __html: footer }} />
      {page.schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: s }} />
      ))}
    </>
  );
}
