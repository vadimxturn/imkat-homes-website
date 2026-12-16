// Header and footer of every page, drawn from their data (types/header.ts, types/footer.ts; lib/render/header.ts,
// lib/render/footer.ts) in lib/content.js, with the fixes applied in components/WpPage.tsx.

export function SiteHeader({ html }: { html: string }) {
  return <div className="wp-header" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function SiteFooter({ html }: { html: string }) {
  return <div className="wp-footer" dangerouslySetInnerHTML={{ __html: html }} />;
}
