'use client';
// The home screen's parts, with the free UI Stacks components (components/ui/)
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpenText, Building2, CalendarDays, CircleCheck, CircleHelp, FilePen, House, Image, MapPin, Megaphone, PanelsTopLeft, RefreshCw, Ruler, Search, Sofa, Star, Store, TriangleAlert, Users, type LucideIcon } from 'lucide-react';
import { Badge } from './ui/badge';
import { EmptyState } from './ui/empty-state';
import { SearchInput } from './ui/search-input';
import { Timeline } from './ui/timeline';

export interface HomeCard { slug: string; label: string; hint: string; unit: string; group: 'Website' | 'Settings'; total: number }
interface Entry { href: string; kind: string; title: string; path?: string; updatedAt: string; status?: string }
interface SearchIn { slug: string; label: string; title: string; byPath: boolean }
interface Props { name: string; admin: string; site?: string; showBuild: boolean; cards: HomeCard[]; drafts: Entry[]; recent: Entry[]; searchIn: SearchIn[] }

const ICONS: Record<string, LucideIcon> = {
  'site-pages': PanelsTopLeft, 'client-city-pages': MapPin, projects: House, events: CalendarDays, posts: BookOpenText, media: Image,
  'model-pages': Ruler, 'package-pages': Sofa, 'faq-sets': CircleHelp, 'google-reviews': Star, 'landing-pages': Megaphone,
  'seo-pages': Search, 'franchise-pages': Store, franchises: Building2, users: Users,
};
const day = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const time = (iso: string) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
const h2 = 'text-[15px] font-semibold text-fg';

export function HomeView({ name, admin, site, showBuild, cards, drafts, recent, searchIn }: Props) {
  // dates are written in the visitor's time zone, which the server does not know
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className="uis mx-auto flex max-w-[1120px] flex-col gap-9 pt-10 pb-16">
      <header className="flex flex-col gap-5">
        <div>
          <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em] text-fg">What would you like to change{name ? `, ${name.split(/[\s@]/)[0]}` : ''}?</h1>
          <p className="mt-1.5 text-[15px] text-fg-muted"><strong className="font-semibold text-fg">Save draft</strong> keeps your work for later. <strong className="font-semibold text-fg">Publish</strong> puts it on the website.</p>
          {showBuild && <BuildState />}
        </div>
        <FindAnything admin={admin} site={site} searchIn={searchIn} />
      </header>

      {(['Website', 'Settings'] as const).map((group) => {
        const list = cards.filter((c) => c.group === group);
        if (!list.length) return null;
        return (
          <section key={group} className="flex flex-col gap-3" aria-labelledby={`home-${group}`}>
            <h2 id={`home-${group}`} className={h2}>{group === 'Website' ? 'On the website' : 'Search and settings'}</h2>
            <div className={group === 'Website' ? 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3' : 'grid gap-3 sm:grid-cols-2 lg:grid-cols-4'}>
              {list.map((c) => <Card key={c.slug} c={c} href={`${admin}/collections/${c.slug}`} big={group === 'Website'} />)}
            </div>
          </section>
        );
      })}

      <div className="grid gap-9 lg:grid-cols-2">
        <section className="flex flex-col gap-3" aria-labelledby="home-drafts">
          <h2 id="home-drafts" className={h2}>Drafts, not on the website yet</h2>
          {drafts.length ? (
            <ul className="flex flex-col overflow-hidden rounded-2xl bg-surface shadow-[var(--shadow-card)]">
              {drafts.map((d) => (
                <li key={d.href} className="border-b border-border last:border-b-0">
                  <a href={d.href} className="flex items-center gap-3 px-4 py-3 outline-none hover:bg-subtle focus-visible:bg-select-soft">
                    <FilePen size={16} className="shrink-0 text-fg-subtle" aria-hidden />
                    <span className="min-w-0 flex-1 truncate font-medium text-fg">{d.title}</span>
                    <Badge tone="warning">Draft</Badge>
                    <span className="w-14 shrink-0 text-right text-[12px] text-fg-subtle">{ready ? day(d.updatedAt) : ''}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl bg-surface px-4 py-8 shadow-[var(--shadow-card)]"><EmptyState size="sm" headingAs="h3" title="No drafts" description="Everything you saved is on the website." /></div>
          )}
        </section>
        <section className="flex flex-col gap-3" aria-labelledby="home-recent">
          <h2 id="home-recent" className={h2}>Changed last</h2>
          <div className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-card)]">
            {recent.length ? (
              <Timeline
                aria-label="Changed last"
                visible={5}
                events={(ready ? recent : []).map((r) => ({
                  id: r.href,
                  title: <a href={r.href} className="font-medium text-fg outline-none hover:underline focus-visible:underline">{r.title}</a>,
                  body: `${r.kind}${r.path && r.path !== r.title ? ` · ${r.path}` : ''}`,
                  day: day(r.updatedAt),
                  time: time(r.updatedAt),
                  dateTime: r.updatedAt,
                }))}
              />
            ) : (
              <EmptyState size="sm" headingAs="h3" title="Nothing changed yet" description="Open a section above to make your first change." />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function Card({ c, href, big }: { c: HomeCard; href: string; big: boolean }) {
  const Icon = ICONS[c.slug] ?? PanelsTopLeft;
  return (
    <a href={href} className="group flex items-start gap-3.5 rounded-2xl bg-surface p-4 shadow-[var(--shadow-card)] outline-none transition-shadow duration-150 hover:shadow-[0_0_0_1.5px_var(--select)] focus-visible:shadow-[0_0_0_2px_var(--select)]">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-select-soft text-select-text"><Icon size={20} strokeWidth={1.75} aria-hidden /></span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-1.5 text-[15px] font-semibold text-fg">
          {c.label}
          {big && <ArrowRight size={15} aria-hidden className="text-fg-subtle opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />}
        </span>
        <span className="text-[13px] text-fg-muted">{c.hint}</span>
        <span className="mt-2 text-[12px] font-medium text-fg-subtle tabular-nums">{c.total.toLocaleString('en-US')} {c.unit}</span>
      </span>
    </a>
  );
}

type Build = { state: 'building' | 'live' | 'failed'; time: string };
const ASK_AGAIN = 15_000;
/** Answers without a state, one after the other, before it stops asking */
const MAX_UNKNOWN = 5;

/** The website's newest build, asked for after the screen is open. Its space is kept from the start, two lines on a
 *  phone and one on a computer, so nothing below moves when the text comes or changes. */
function BuildState() {
  const [build, setBuild] = useState<Build | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let run = 0;
    let unknown = 0;
    const ask = async () => {
      const id = ++run;
      const answer = (await fetch('/api/build-status', { credentials: 'include', signal: AbortSignal.timeout(10_000) })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)) as Build | { state: null } | null;
      // the tab was hidden or the screen closed while it waited
      if (id !== run) return;
      if (answer?.state) {
        unknown = 0;
        setBuild(answer);
        if (answer.state !== 'building') return;
      } else if (++unknown >= MAX_UNKNOWN) {
        setBuild(null);
        return;
      }
      timer = setTimeout(ask, ASK_AGAIN);
    };
    const onVisibility = () => {
      clearTimeout(timer);
      run++;
      unknown = 0;
      if (!document.hidden) ask();
    };
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearTimeout(timer);
      run++;
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const at = build && `${day(build.time)}, ${time(build.time)}`;
  return (
    <p role="status" className="mt-2 flex min-h-10 items-start gap-1.5 text-[13px] leading-5 text-fg-muted sm:min-h-5">
      {build?.state === 'building' && <><RefreshCw size={15} className="mt-0.5 shrink-0 text-select-text" aria-hidden /><span>The website is updating now. Started {at}.</span></>}
      {build?.state === 'live' && <><CircleCheck size={15} className="mt-0.5 shrink-0 text-success-text" aria-hidden /><span>All published changes are online. Last update {at}.</span></>}
      {build?.state === 'failed' && <><TriangleAlert size={15} className="mt-0.5 shrink-0 text-danger-text" aria-hidden /><span className="text-danger-text">Update failed {at}. The last changes are not online yet. Tell the super admin.</span></>}
    </p>
  );
}

/** One search over every page, project, event and article the user may read */
function FindAnything({ admin, site, searchIn }: { admin: string; site?: string; searchIn: SearchIn[] }) {
  const [q, setQ] = useState('');
  const [found, setFound] = useState<{ href: string; title: string; path?: string; kind: string }[] | null>(null);
  const [loading, setLoading] = useState(false);
  const run = useRef(0);

  useEffect(() => {
    const text = q.trim();
    const id = ++run.current;
    if (text.length < 2) {
      setFound(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(async () => {
      const lists = await Promise.all(
        searchIn.map(async (c) => {
          const p = new URLSearchParams({ limit: '5', depth: '0', draft: 'true', [`select[${c.title}]`]: 'true' });
          p.set(`where[and][0][or][0][${c.title}][like]`, text);
          if (c.byPath) {
            p.set('select[path]', 'true');
            p.set('where[and][0][or][1][path][like]', text.toLowerCase().replace(/\s+/g, '-'));
          }
          if (site) p.set('where[and][1][franchise][equals]', site);
          const r = await fetch(`/api/${c.slug}?${p}`, { credentials: 'include' }).catch(() => null);
          const docs = r?.ok ? ((await r.json()).docs as Record<string, unknown>[]) : [];
          return docs.map((d) => ({ href: `${admin}/collections/${c.slug}/${d.id}`, title: String(d[c.title] ?? d.path ?? d.id), path: d.path as string | undefined, kind: c.label }));
        }),
      );
      // an answer to an older text must not replace the newer one
      if (id !== run.current) return;
      setFound(lists.flat());
      setLoading(false);
    }, 250);
    return () => clearTimeout(timer);
  }, [q, site, admin, searchIn]);

  return (
    <div className="flex flex-col gap-2">
      <SearchInput size="lg" value={q} onValueChange={setQ} loading={loading} recent={[]} maxRecent={0} placeholder="Find a page, city, project, event or article" aria-label="Find a page, city, project, event or article" />
      {found && (
        <div className="overflow-hidden rounded-2xl bg-surface shadow-[var(--shadow-card)]" role="region" aria-label="Search results" aria-live="polite">
          {found.length ? (
            <ul>
              {found.map((f) => (
                <li key={f.href} className="border-b border-border last:border-b-0">
                  <a href={f.href} className="flex items-center gap-3 px-4 py-2.5 outline-none hover:bg-subtle focus-visible:bg-select-soft">
                    <span className="min-w-0 flex-1 truncate"><span className="font-medium text-fg">{f.title}</span>{f.path && f.path !== f.title && <span className="ml-2 text-[13px] text-fg-subtle">{f.path}</span>}</span>
                    <Badge>{f.kind}</Badge>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-5 text-fg-muted">Nothing found for “{q.trim()}”. Try a shorter word{site ? ', or pick “All my sites” at the top' : ''}.</p>
          )}
        </div>
      )}
    </div>
  );
}
