// Header and footer of every page. The footer is drawn from its data (types/footer.ts, lib/render/footer.ts); the header
// is still the captured WordPress markup (with the fixes applied in components/WpPage.tsx) until stage 2 of
// docs/rebuild-plan.md replaces it too.

export function SiteHeader({ html }: { html: string }) {
  return <div className="wp-header" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function SiteFooter({ html }: { html: string }) {
  return <div className="wp-footer" dangerouslySetInnerHTML={{ __html: html }} />;
}
