// The CMS home screen (admin.components.views.dashboard): big buttons for what the user can change, and the entries
// changed last on the picked site. Only what the user's role may read is shown.
import type { AdminViewServerProps, CollectionSlug, Where } from 'payload';
import { Gutter } from '@payloadcms/ui';
import { pickedSite } from '../admin/plain';

const BUTTONS: { slug: CollectionSlug; label: string; hint: string; icon: string; unit: string }[] = [
  { slug: 'franchise-pages', label: 'Pages', hint: 'The texts of each franchise site', icon: '📄', unit: 'pages' },
  { slug: 'client-city-pages', label: 'City pages', hint: 'The pages of each city', icon: '📍', unit: 'cities' },
  { slug: 'projects', label: 'Projects', hint: 'Finished projects, their photos and facts', icon: '🏡', unit: 'projects' },
  { slug: 'events', label: 'Events', hint: 'Open houses and seminars', icon: '📅', unit: 'events' },
  { slug: 'posts', label: 'Blog', hint: 'Guide articles', icon: '✍️', unit: 'articles' },
  { slug: 'seo-pages', label: 'Google results', hint: 'The title and description Google shows', icon: '🔍', unit: 'pages' },
  { slug: 'media', label: 'Photos', hint: 'Upload and find photos', icon: '🖼️', unit: 'photos' },
  { slug: 'franchises', label: 'Franchises', hint: 'Phone, address, cities served', icon: '🏢', unit: 'sites' },
  { slug: 'users', label: 'Users', hint: 'Who can log in, and what they may change', icon: '👤', unit: 'users' },
];
// "Recently changed" looks in these; the site picked at the top narrows them by their Site field
const RECENT: { slug: CollectionSlug; label: string; title: string }[] = [
  { slug: 'franchise-pages', label: 'Page', title: 'path' },
  { slug: 'client-city-pages', label: 'City page', title: 'name' },
  { slug: 'projects', label: 'Project', title: 'title' },
  { slug: 'events', label: 'Event', title: 'title' },
  { slug: 'seo-pages', label: 'SEO', title: 'path' },
  { slug: 'posts', label: 'Post', title: 'title' },
];

// the collections with a Site field (the others are not narrowed by the site picker)
const SITE_FIELD: string[] = ['franchise-pages', 'client-city-pages', 'projects', 'events', 'seo-pages', 'posts'];

type Recent = { href: string; kind: string; title: string; updatedAt: string; status?: string };

export async function Home({ initPageResult, permissions, user }: AdminViewServerProps & { permissions: { collections?: Record<string, { read?: boolean }> } }) {
  const { req } = initPageResult;
  const can = (slug: string) => Boolean(permissions?.collections?.[slug]?.read);
  const site = pickedSite(req.headers.get('cookie'));
  const admin = req.payload.config.routes.admin;
  const isSuper = (user as { role?: string } | null)?.role === 'super_admin';
  // a button only where the user has something to change: a role may read a section and own none of its entries.
  // The count is of the picked site, as the list will show.
  const buttons = (
    await Promise.all(
      BUTTONS.filter((b) => can(b.slug) && (isSuper || b.slug !== 'users')).map(async (b) => {
        const mine = (await req.payload.count({ collection: b.slug, overrideAccess: false, user: req.user, req })).totalDocs;
        if (!mine && !isSuper && b.slug !== 'media') return null;
        const bySite = site && SITE_FIELD.includes(b.slug);
        const total = bySite ? (await req.payload.count({ collection: b.slug, where: { franchise: { equals: site } }, overrideAccess: false, user: req.user, req })).totalDocs : mine;
        return { ...b, total };
      }),
    )
  ).filter((b) => b !== null);

  const recent: Recent[] = (
    await Promise.all(
      RECENT.filter((r) => can(r.slug)).map(async (r) => {
        const where: Where | undefined = site ? { franchise: { equals: site } } : undefined;
        const { docs } = await req.payload.find({
          collection: r.slug,
          where,
          sort: '-updatedAt',
          limit: 5,
          depth: 0,
          select: { [r.title]: true, updatedAt: true, _status: true },
          overrideAccess: false,
          user: req.user,
          req,
        });
        return (docs as unknown as Record<string, unknown>[]).map((d) => ({
          href: `${admin}/collections/${r.slug}/${d.id}`,
          kind: r.label,
          title: String(d[r.title] ?? d.id),
          updatedAt: String(d.updatedAt),
          status: d._status as string | undefined,
        }));
      }),
    )
  )
    .flat()
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 8);

  const name = (user as { name?: string; email?: string } | null)?.name || (user as { email?: string } | null)?.email || '';
  return (
    <Gutter className="imk-home">
      <h1>Hello{name ? `, ${name}` : ''}</h1>
      <p className="imk-home__lead">What would you like to change today?</p>
      <ol className="imk-home__steps">
        <li><b>1</b> Pick your site at the top right</li>
        <li><b>2</b> Choose what to change below, then open it</li>
        <li><b>3</b> <span><em>Save draft</em> keeps it for later, <em>Publish</em> puts it on the website</span></li>
      </ol>
      <div className="imk-home__buttons">
        {buttons.map((b) => (
          <a key={b.slug} className="imk-home__button" href={`${admin}/collections/${b.slug}`}>
            <span className="imk-home__icon" aria-hidden="true">{b.icon}</span>
            <strong>{b.label}</strong>
            <span>{b.hint}</span>
            <small>{b.total.toLocaleString('en-US')} {b.unit}</small>
          </a>
        ))}
      </div>
      <h2>Recently changed</h2>
      {recent.length ? (
        <ul className="imk-home__recent">
          {recent.map((r) => (
            <li key={r.href}>
              <a href={r.href}>{r.title}</a>
              <span>
                {r.kind} · {new Date(r.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}{' '}
                {r.status === 'draft' ? <em className="imk-badge imk-badge--draft">Draft, not on the website yet</em> : <em className="imk-badge">On the website</em>}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="imk-home__empty">Nothing changed yet. Open a section above to make your first change.</p>
      )}
    </Gutter>
  );
}
