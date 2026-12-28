// Which addresses the website has, for the screens where someone types one (Menu and footer, Redirects): its pages, the
// files it serves, and the redirects in its code. Read from the website's files, as the website itself does:
//   pages       allPaths() in lib/content.js
//   redirects   next.config.mjs and redirects.mjs, read as text (the CMS cannot run the website's code)
// scripts/roundtrip-all.ts compares the redirects with the ones the website really has: a new kind of rule there fails
// that check until it is known here.
import type { ContentStore } from '../cityPages/store';

type Obj = Record<string, any>;
export interface WebsiteAddresses {
  isPage(path: string): boolean;
  /** The page with this address in other capitals: the website's redirects do not tell them apart */
  pageLike(path: string): string | undefined;
  /** A file or a program of the website: /sitemap.xml, /wp/… */
  isFile(path: string): boolean;
  /** Where the redirects in code send this address, after the last one, or null */
  leadsTo(path: string): string | null;
}
/** An entry with "Take off the website": its page is gone, its address leads to the list of its site */
export interface OffEntry { path: string; list: string }

/** Addresses of the program itself; what is in public/ is read */
const PROGRAM = ['_next', 'api', 'wp', 'wp-css', 'wp-data', 'wp-svg', 'sitemap.xml', 'robots.txt'];
const ENTRY_FOLDERS = { 'blog-posts': '/', 'project-pages': '/project/', 'event-pages': '/events/' };
const escaped = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

type Rule = (path: string) => string | null;
/** One rule as Next.js reads it: "/blog/page/:n/", "/:office(reno|sacramento)/promo/:slug/" */
function ruleOf(source: string, destination: string): Rule {
  const names: string[] = [];
  let pattern = '';
  let from = 0;
  for (const m of source.matchAll(/:(\w+)(?:\(([^()]*)\))?/g)) {
    pattern += `${escaped(source.slice(from, m.index))}(${m[2] ?? '[^/]+'})`;
    names.push(m[1]!);
    from = m.index + m[0].length;
  }
  const test = new RegExp(`^${pattern}${escaped(source.slice(from))}$`, 'i');
  return (path) => {
    const m = path.match(test);
    return m && names.reduce((to, name, i) => to.replace(`:${name}`, m[i + 1]!), destination);
  };
}

/** The rules written out in redirects.mjs and next.config.mjs; the last one, made in a loop, is in websiteAddresses(). `cities`: the names in the office sites' city rules, which are the "group" of those rules */
function rulesInCode(code: string, cities: string[] = []): Rule[] {
  const consts = new Map([...code.matchAll(/^const (\w+) = '([^']*)';$/gm)].map((m) => [m[1]!, m[2]!]));
  consts.set('group', cities.join('|'));
  const filled = (s: string) => s.replace(/\$\{(\w+)\}/g, (all, name) => consts.get(name) ?? all);
  const out: Rule[] = [];
  const add = (source: string, destination: string) => {
    // next.config.mjs narrows this one: only the old city names, which end in "-adu-builder"
    if (/\/cities\/:city\/$/.test(source) && destination === '/cities/') source = source.replace(/:city\/$/, ':city(.+-adu-builders?)/');
    out.push(ruleOf(decodeURI(source), destination));
  };
  for (const [, from, to] of code.matchAll(/both\('([^']+)', '([^']+)'/g)) { add(from!, to!); add(`/reno${from}`, `/reno${to}`); }
  for (const m of code.matchAll(/\{ source: (['`])(.*?)\1, destination: (['`])(.*?)\3/g)) {
    const [source, destination] = [filled(m[2]!), filled(m[4]!)];
    // next.config.mjs also has rewrites, of the website's own files
    if (!`${source}${destination}`.includes('${') && !source.startsWith('/wp/')) add(source, destination);
  }
  // the list of California cities, one rule each
  const list = code.match(/const californiaCities = \[([^\]]*)\]\.map\(\s*\(city\) => \(\{ source: `([^`]*)`, destination: `([^`]*)`/);
  for (const [, city] of (list?.[1] ?? '').matchAll(/'([^']+)'/g)) add(list![2]!.replace('${city}', city!), list![3]!.replace('${city}', city!));
  return out;
}

export async function websiteAddresses(store: ContentStore, off: OffEntry[]): Promise<WebsiteAddresses> {
  const text = async (file: string) => {
    const f = await store.read(file);
    if (!f) throw new Error(`Missing ${file}`);
    return f.text;
  };
  const json = async (file: string) => JSON.parse(await text(file));
  const keyed = ['content/wp/pages.json', 'content/wp/pages-reno.json', 'content/extra/pages.json', 'content/extra/cities.json', 'content/extra/reno-cities.json', 'content/extra/main-copy.json', 'content/extra/reno-services.json'];
  const listed = ['content/cities/cities.json', 'content/extra/reno-posts.json', 'content/landing/city-pages.json', 'content/landing/general-pages.json', 'content/landing/single-pages.json'];
  const folders = Object.entries(ENTRY_FOLDERS).flatMap(([folder, at]) => ['main', 'reno'].map((site) => [`content/${folder}/${site}`, `${site === 'reno' ? '/reno' : ''}${at}`] as const));
  const [byKey, byPath, entries, packages, offices, regions, moved, config, code, files] = await Promise.all([
    Promise.all(keyed.map(json)),
    Promise.all(listed.map(json)),
    Promise.all(folders.map(async ([dir, at]) => (await store.list(dir)).filter((f) => f.endsWith('.json')).map((f) => `${at}${f.slice(dir.length + 1, -5)}/`))),
    json('content/package-pages.json'),
    store.list('content/franchises').then((l) => Promise.all(l.filter((f) => f.endsWith('.json')).map(json))),
    json('content/city-regions.json'),
    json('content/landing/redirects.json') as Promise<{ source: string; destination: string }[]>,
    text('next.config.mjs'),
    text('redirects.mjs'),
    store.list('public'),
  ]);

  const pages = new Set<string>([
    ...byKey.flatMap((d) => Object.keys(d)),
    ...byPath.flatMap((d) => (d as Obj[]).map((e) => e.path as string)),
    ...entries.flat(),
    ...Object.keys(packages.pages),
  ].filter((p) => p.startsWith('/')));
  const built = (offices as Obj[]).filter((o) => !o.hidden);
  for (const o of built) for (const p of Object.keys(o.pages)) pages.add(p);
  // a city's page is at its office; every address it had before leads there (lib/regions.mjs)
  const cities = new Map<string, string>();
  for (const [from, c] of Object.entries(regions.cities as Obj)) for (const p of [from, ...(c.before ?? [])]) cities.set(p.toLowerCase(), `/${c.office}/cities/${c.slug}/`);
  for (const p of cities.keys()) pages.delete(p);
  for (const p of cities.values()) pages.add(p);
  const gone = new Map(off.map((e) => [e.path.toLowerCase(), e.list]));
  for (const e of off) pages.delete(e.path);

  const cityNames = [byKey[0], byKey[3]].flatMap((d) => Object.keys(d)).map((p) => p.match(/^\/cities\/([^/]+-adu-builders?)\/$/)?.[1]).filter((n): n is string => Boolean(n));
  const rules: Rule[] = [
    ...rulesInCode(config),
    (p) => cities.get(p.toLowerCase()) ?? null,
    (p) => gone.get(p.toLowerCase()) ?? null,
    ...moved.map((r) => ruleOf(r.source, r.destination)),
    ...rulesInCode(code, cityNames),
    // what an office site has no page for leads to the same address on the main site (localCatchAll)
    ...built.map((o): Rule => (p) => {
      const own = `/${o.site}/`;
      if (!p.toLowerCase().startsWith(own) || p.length === own.length || !p.endsWith('/')) return null;
      const rest = p.slice(own.length - 1);
      if (/^\/(?:cities|city|category)\//i.test(rest) || Object.keys(o.pages).some((x) => x.toLowerCase() === p.toLowerCase())) return null;
      return rest;
    }),
  ];
  const lower = new Map([...pages].map((p) => [p.toLowerCase(), p]));
  const served = new Set([...PROGRAM, ...files.map((f) => f.slice('public/'.length).toLowerCase())]);
  return {
    isPage: (p) => pages.has(p),
    pageLike: (p) => lower.get(p.toLowerCase()),
    isFile: (p) => served.has(p.split('/')[1]?.toLowerCase() ?? ''),
    leadsTo(p) {
      let to: string | null = null;
      for (let next: string | null = p, steps = 0; next && steps < 10; steps++) {
        const from: string = next;
        next = null;
        for (const rule of rules) if ((next = rule(from))) break;
        to = next ?? to;
      }
      return to;
    },
  };
}
