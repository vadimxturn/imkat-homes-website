// A service, list or landing page as on https://imkatconstruction.com: the Elementor root of the page, then its sections
// in order (components/sections/live/LiveSection.tsx); the content is the page's (lib/data/livePages.ts).
import LiveSection from '@/components/sections/live/LiveSection';
import { liveContext } from '@/components/sections/live/liveContext';
import { getLivePage } from '@/lib/data/livePages';
import { getSite, siteOf } from '@/lib/data/sites';

export default function LivePageTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const page = getLivePage(path);
  if (!page) throw new Error(`LivePageTemplate: no page at ${path}`);
  const site = getSite(siteOf(path));
  // the data already has the Nevada copy and the office's own links (scripts/livepages/page-html.mjs); an office page's
  // folder ("san-jose") leads its "See all projects" to the office's list
  const c = liveContext(page, site, { site: path.split('/')[1] ?? '', wpBase, reno: site.id === 'reno' });
  return (
    <>
      {page.style && <style id="elementor-frontend-inline-css" dangerouslySetInnerHTML={{ __html: page.style }} />}
      <div className={page.root.cls} data-elementor-id={page.root.id} data-elementor-post-type={page.root.postType} data-elementor-type={page.root.type} data-imk-custom={page.root.custom}>
        {page.order.map((name) => (
          <LiveSection key={name} page={page} name={name} c={c} site={site} />
        ))}
      </div>
    </>
  );
}
