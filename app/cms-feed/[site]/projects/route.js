import { SITE_PREFIX } from '@/cms/lib/cms';
import { projectsPage } from '@/cms/lib/renderEntries';

// Same response as WordPress' admin-ajax "load_more_projects" (projects page infinite scroll + bedroom filter)
export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
  const { site } = await params;
  if (!(site in SITE_PREFIX)) return Response.json({ success: false }, { status: 404 });
  const u = new URL(req.url);
  const page = Math.max(1, Number(u.searchParams.get('page') || 1));
  const r = await projectsPage(site, page, u.searchParams.get('bedroom') || '');
  return Response.json(
    { success: true, data: { html_desktop: r.desktop, html_mobile: r.mobile, total_pages: r.totalPages, current_page: page } },
    { headers: { 'cache-control': 's-maxage=60, stale-while-revalidate=600' } }
  );
}
