import { pageHtml } from '@/lib/content';

/**
 * Renders one page exactly as designed in WordPress/Elementor:
 * the page's own markup plus the stylesheets it used on the live site.
 */
export default function WpPage({ page }) {
  const html = pageHtml(page.id);
  return (
    <>
      {page.css.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="page" />
      ))}
      <div className="wp-page" data-body-class={page.bodyClass} dangerouslySetInnerHTML={{ __html: html }} />
      {page.schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: s }} />
      ))}
    </>
  );
}
