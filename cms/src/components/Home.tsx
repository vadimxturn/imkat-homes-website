// The CMS home screen (admin.components.views.dashboard): big buttons for what the user can change, and the entries
// changed last on the picked site. Only what the user's role may read is shown.
import type { AdminViewServerProps, CollectionSlug, Where } from 'payload';
import { Gutter } from '@payloadcms/ui';
import { pickedSite } from '../admin/plain';

const BUTTONS: { slug: CollectionSlug; label: string; hint: string }[] = [
  { slug: 'franchise-pages', label: 'Pages', hint: 'The texts of each franchise site' },
  { slug: 'client-city-pages', label: 'City pages', hint: 'The pages of each city' },
  { slug: 'projects', label: 'Projects', hint: 'Finished projects, their photos and facts' },
  { slug: 'events', label: 'Events', hint: 'Open houses and seminars' },
  { slug: 'seo-pages', label: 'SEO', hint: 'Titles and descriptions Google shows' },
  { slug: 'media', label: 'Photos', hint: 'Upload and find photos' },
  { slug: 'franchises', label: 'Franchises', hint: 'Phone, address, cities served' },
  { slug: 'users', label: 'Users', hint: 'Who can log in, and what they may change' },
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

type Recent = { href: string; kind: string; title: string; updatedAt: string; status?: string };

export async function Home({ initPageResult, permissions, user }: AdminViewServerProps & { permissions: { collections?: Record<string, { read?: boolean }> } }) {
  const { req } = initPageResult;
  const can = (slug: string) => Boolean(permissions?.collections?.[slug]?.read);
  const site = pickedSite(req.headers.get('cookie'));
  const admin = req.payload.config.routes.admin;
  const isSuper = (user as { role?: string } | null)?.role === 'super_admin';
  // a button only where the user has something to change: a role may read a section and own none of its entries
  const buttons = (
    await Promise.all(
      BUTTONS.filter((b) => can(b.slug) && (isSuper || b.slug !== 'users')).map(async (b) =>
        isSuper || b.slug === 'media' || (await req.payload.count({ collection: b.slug, overrideAccess: false, user: req.user, req })).totalDocs ? b : null,
      ),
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
      <p className="imk-home__lead">Pick your site at the top, then choose what to change. Save keeps a draft; Publish puts it on the website.</p>
      <div className="imk-home__buttons">
        {buttons.map((b) => (
          <a key={b.slug} className="imk-home__button" href={`${admin}/collections/${b.slug}`}>
            <strong>{b.label}</strong>
            <span>{b.hint}</span>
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
                {r.kind} · {new Date(r.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                {r.status === 'draft' ? ' · draft, not on the website yet' : ''}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p>Nothing yet.</p>
      )}
    </Gutter>
  );
}
