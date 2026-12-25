// The page sections and card rows without the projects, events and posts that are taken off the website (lib/takenOff.mjs).
// A row of projects or posts gets another one in its place, so it stays as full as it was; an event is not replaced.
import mainCards from '@/public/wp/cards.json';
import renoCards from '@/public/wp/reno/cards.json';
import { gridCard, phoneGridCard } from '@/lib/data/newEntries';
import { projectValues } from '@/lib/data/projectEdits';
import { addedPosts, copiedPosts } from '@/lib/data/postEdits';
import { attribute } from '@/lib/html/eventFields.mjs';
import { entryPath, isTakenOff, takenOff, withoutOffCards } from '@/lib/takenOff.mjs';
import { nevadaText } from '@/lib/text/nevada';
import type { SiteId } from '@/types/content';
import type { BlogSliderData, FeaturedProjectData, PostsData } from '@/types/liveBlocks';

type Item = Record<string, unknown> & { href: string };
const isItem = (v: unknown): v is Item => !!v && typeof v === 'object' && typeof (v as Item).href === 'string';

/** The projects copied from live that are on the website, in the order of the site's list */
const projectsOn = (site: SiteId): string[] => (site === 'reno' ? renoCards : mainCards).projects.map((c) => c.href).filter((p) => !isTakenOff(p));
/** The posts on the website, newest first */
const postsOn = (site: SiteId) =>
  [...copiedPosts(site).values(), ...addedPosts(site).filter((p) => p.approved !== false)].filter((p) => !isTakenOff(p.path)).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

/** The first `n` of `from` that are not in the row yet */
const others = <T,>(from: T[], pathOf: (x: T) => string, row: Item[], n: number): T[] => {
  const have = new Set(row.map((x) => entryPath(x.href)));
  return from.filter((x) => !have.has(pathOf(x))).slice(0, n);
};

/** What takes the place of `gone`, in the same shape */
function instead(gone: Item[], row: Item[], site: SiteId): unknown[] {
  const like = gone[0]!;
  const text = site === 'reno' ? nevadaText : (s: string) => s;
  if (Array.isArray(like.facts)) {
    const card = 'hover' in like ? gridCard : phoneGridCard;
    return others(projectsOn(site), (p) => p, row, gone.length).map((p, i) => ({ ...card(p, projectValues(p)), ...(gone[i]!.hidden ? { hidden: true } : {}) }));
  }
  if ('category' in like && 'date' in like)
    return others(postsOn(site), (p) => p.path, row, gone.length).map((p): PostsData['posts'][number] => ({
      href: p.path,
      photo: { src: p.photo.url, alt: text(p.photo.alt), className: 'attachment-large size-large wp-post-image', loading: 'lazy' },
      category: text(p.category),
      title: text(p.title),
      date: p.date,
    }));
  if ('badge' in like && 'excerpt' in like)
    return others(postsOn(site), (p) => p.path, row, gone.length).map((p): BlogSliderData['slides'][number] => ({
      ...(like as unknown as BlogSliderData['slides'][number]), href: p.path, photo: p.photo.url, date: p.date, title: text(p.title), excerpt: '',
    }));
  return [];
}

/** Another finished home with as many bedrooms in the slider of a single project */
function featuredInstead(project: NonNullable<FeaturedProjectData['project']>, site: SiteId): FeaturedProjectData['project'] {
  const beds = project.facts[1]?.text.match(/\d+/)?.[0];
  const on = projectsOn(site);
  const p = on.find((x) => projectValues(x).bedrooms === beds) ?? on[0];
  if (!p) return undefined;
  const v = projectValues(p);
  const facts = [`${v.area} sq`, `${v.bedrooms} Bedroom`, `${v.bathrooms} Bathroom`];
  return {
    ...project,
    photos: v.gallery.map((x) => ({ src: x.url, alt: x.alt || v.title, decoding: 'async' as const, loading: 'lazy' as const })),
    title: v.title,
    facts: project.facts.map((f, i) => ({ ...f, text: facts[i] ?? f.text })),
    description: attribute(v.details),
    link: { ...project.link, href: p },
  };
}

/** The sections of a page of `site` without the entries that are off */
export function withoutTakenOff<T>(value: T, site: SiteId): T {
  if (!takenOff.size) return value;
  if (typeof value === 'string') return withoutOffCards(value) as T;
  if (Array.isArray(value)) {
    const gone = value.filter((v) => isItem(v) && isTakenOff(v.href)) as Item[];
    const row = value.filter((v) => !gone.includes(v as Item));
    return [...row.map((v) => withoutTakenOff(v, site)), ...(gone.length ? instead(gone, row.filter(isItem), site) : [])] as T;
  }
  if (!value || typeof value !== 'object') return value;
  const v = value as Record<string, unknown>;
  const project = v.project as FeaturedProjectData['project'];
  if (project?.link?.href && isTakenOff(project.link.href)) return { ...v, project: featuredInstead(project, site) } as T;
  const out = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, withoutTakenOff(x, site)]));
  // the line of a list without events
  if (Array.isArray(v.events) && v.events.length && !(out.events as unknown[]).length) out.none = 'No events found.';
  return out as T;
}
