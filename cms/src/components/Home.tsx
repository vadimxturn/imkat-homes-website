// The CMS home screen (admin.components.views.dashboard): search, what the user can change, drafts waiting to be
// published and the entries changed last on the picked site. Only what the user's role may read is shown. Drawn by
// HomeView.tsx (UI Stacks components); this file reads the data.
import type { AdminViewServerProps, CollectionSlug, Where } from 'payload';
import { Gutter } from '@payloadcms/ui';
import { pickedSite } from '../admin/plain';
import { HomeView, type HomeCard } from './HomeView';

const BUTTONS: Omit<HomeCard, 'total'>[] = [
  { slug: 'site-pages', label: 'Website pages', hint: 'Home, About, Services, Contact, FAQ and more', unit: 'pages', group: 'Website' },
  { slug: 'client-city-pages', label: 'City pages', hint: 'The page of each city', unit: 'cities', group: 'Website' },
  { slug: 'model-pages', label: 'Models', hint: 'The ADU plans, their photos and facts', unit: 'models', group: 'Website' },
  { slug: 'package-pages', label: 'Interior packages', hint: 'Finishes of the four packages', unit: 'packages', group: 'Website' },
  { slug: 'projects', label: 'Projects', hint: 'Finished homes, their photos and facts', unit: 'projects', group: 'Website' },
  { slug: 'events', label: 'Events', hint: 'Open houses and seminars', unit: 'events', group: 'Website' },
  { slug: 'posts', label: 'Blog', hint: 'Every post, and new ones', unit: 'posts', group: 'Website' },
  { slug: 'faq-sets', label: 'Shared questions', hint: 'Questions shown on many pages', unit: 'sets', group: 'Website' },
  { slug: 'google-reviews', label: 'Google reviews', hint: 'The rating and the wall of reviews', unit: 'list', group: 'Website' },
  { slug: 'landing-pages', label: 'City ad pages', hint: 'The pages ads lead to', unit: 'pages', group: 'Website' },
  { slug: 'media', label: 'Photos', hint: 'Upload and find photos', unit: 'photos', group: 'Website' },
  { slug: 'seo-pages', label: 'Google results', hint: 'The title and description Google shows', unit: 'pages', group: 'Settings' },
  { slug: 'franchise-pages', label: 'Office pages on Google', hint: 'The same for the office sites', unit: 'pages', group: 'Settings' },
  { slug: 'franchises', label: 'Franchises', hint: 'Phone, address, cities served', unit: 'sites', group: 'Settings' },
  { slug: 'users', label: 'Users', hint: 'Who can log in, and what they may change', unit: 'users', group: 'Settings' },
];
// "Recently changed" looks in these; the site picked at the top narrows them by their Site field
const RECENT: { slug: CollectionSlug; label: string; title: string }[] = [
  { slug: 'site-pages', label: 'Website page', title: 'name' },
  { slug: 'franchise-pages', label: 'Page', title: 'path' },
  { slug: 'client-city-pages', label: 'City page', title: 'name' },
  { slug: 'projects', label: 'Project', title: 'title' },
  { slug: 'events', label: 'Event', title: 'title' },
  { slug: 'seo-pages', label: 'SEO', title: 'path' },
  { slug: 'posts', label: 'Post', title: 'h1' },
  { slug: 'model-pages', label: 'Model', title: 'name' },
  { slug: 'package-pages', label: 'Interior package', title: 'name' },
  { slug: 'landing-pages', label: 'City ad page', title: 'city' },
  { slug: 'faq-sets', label: 'Shared questions', title: 'name' },
  { slug: 'google-reviews', label: 'Reviews', title: 'name' },
];

// the collections with a Site field (the others are not narrowed by the site picker)
const SITE_FIELD: string[] = ['site-pages', 'franchise-pages', 'client-city-pages', 'projects', 'events', 'seo-pages', 'posts', 'model-pages', 'package-pages', 'landing-pages', 'faq-sets', 'google-reviews'];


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
      (BUTTONS as (HomeCard & { slug: CollectionSlug })[]).filter((b) => can(b.slug) && (isSuper || b.slug !== 'users')).map(async (b) => {
        const mine = (await req.payload.count({ collection: b.slug, overrideAccess: false, user: req.user, req })).totalDocs;
        if (!mine && !isSuper && b.slug !== 'media') return null;
        const bySite = site && SITE_FIELD.includes(b.slug);
        const total = bySite ? (await req.payload.count({ collection: b.slug, where: { franchise: { equals: site } }, overrideAccess: false, user: req.user, req })).totalDocs : mine;
        return { ...b, total };
      }),
    )
  ).filter((b) => b !== null);

  const entries = (
    await Promise.all(
      RECENT.filter((r) => can(r.slug)).map(async (r) => {
        const where: Where | undefined = site ? { franchise: { equals: site } } : undefined;
        const { docs } = await req.payload.find({
          collection: r.slug,
          where,
          sort: '-updatedAt',
          limit: 6,
          depth: 0,
          select: { [r.title]: true, ...(r.slug === 'site-pages' ? { path: true } : {}), updatedAt: true, _status: true },
          overrideAccess: false,
          user: req.user,
          req,
          // the newest version, so a draft shows as one
          draft: true,
        });
        return (docs as unknown as Record<string, unknown>[]).map((d) => ({
          href: `${admin}/collections/${r.slug}/${d.id}`,
          kind: r.label,
          title: String(d[r.title] ?? d.id),
          path: typeof d.path === 'string' ? d.path : undefined,
          updatedAt: String(d.updatedAt),
          status: d._status as string | undefined,
        }));
      }),
    )
  )
    .flat()
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const name = (user as { name?: string; email?: string } | null)?.name || (user as { email?: string } | null)?.email || '';
  return (
    <Gutter className="imk-home">
      <HomeView
        name={name}
        admin={admin}
        site={site}
        showBuild={Boolean(process.env.GITHUB_TOKEN)}
        cards={buttons}
        drafts={entries.filter((e) => e.status === 'draft').slice(0, 6)}
        recent={entries.filter((e) => e.status !== 'draft').slice(0, 8)}
        searchIn={RECENT.filter((r) => can(r.slug)).map(({ slug, label, title }) => ({ slug, label, title, byPath: !['projects', 'events', 'faq-sets', 'google-reviews'].includes(slug) }))}
      />
    </Gutter>
  );
}
