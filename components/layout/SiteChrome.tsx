// Header and footer of every page. Today they are the captured WordPress markup (with the fixes applied in
// components/WpPage.tsx); stage 2 of docs/rebuild-plan.md replaces the HTML with real components.

export function SiteHeader({ html }: { html: string }) {
  return <div className="wp-header" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function SiteFooter({ html }: { html: string }) {
  return <div className="wp-footer" dangerouslySetInnerHTML={{ __html: html }} />;
}
