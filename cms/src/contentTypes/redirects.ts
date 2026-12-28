// The website's own redirects (CMS31): content/settings/redirects.json, a list of { "from": "/old/", "to": "/new/" } that
// redirects.mjs reads. Whole addresses only. The redirects in the website's code are not in it.
import type { WebsiteAddresses } from './websiteAddresses';

export const REDIRECTS_FILE = 'content/settings/redirects.json';
export interface Redirect { from: string; to: string }
/** Vercel takes 2,048 rules for the whole website; about 400 are in its code */
const MOST = 1000;

export const redirectsOf = (text: string): Redirect[] => JSON.parse(text);
export const redirectsText = (list: Redirect[]) => `${JSON.stringify(list, null, 2)}\n`;

/** An address as the file has it: without the website's name, readable letters, "/" at the end (a file name has none) */
export function tidyAddress(v: unknown): string {
  let p = String(v ?? '').trim().replace(/^https?:\/\/(?:www\.)?imkatconstruction\.com(?=\/|$)/i, '');
  try {
    p = decodeURI(p);
  } catch {}
  if (!p.startsWith('/') || /[?#]/.test(p)) return p;
  p = p.replace(/\/$/, '');
  return /\.\w+$/.test(p) ? p : `${p}/`;
}

/** Why this cannot be an address here, or null */
function shapeProblem(p: string): string | null {
  if (!p || p === '/') return p ? null : 'is empty';
  if (/^[a-z]+:|^\/\//i.test(p)) return `“${p}” must be an address of this website, such as /old-page/`;
  if (!p.startsWith('/')) return `“${p}” must start with “/”, such as /old-page/`;
  if (/[:*(){}+\\]/.test(p)) return `“${p}” has a sign for patterns (: * ( ) { } + \\). Only one whole address is possible`;
  if (/[?#]/.test(p)) return `“${p}” has a “?” or “#”. Leave that part out`;
  if (!/^(?:\/[\p{L}\p{N}\p{M}_~-][\p{L}\p{N}\p{M}._~-]*)+\/?$/u.test(p) || p.length > 300) return `“${p}” is not an address. Use letters, digits and “-”, such as /old-page/`;
  return null;
}

/** Why the list cannot go on the website, or null. `now`: the list on the website, whose rows are not looked up again (a page may have been taken off since; redirects.mjs follows that) */
export function redirectsProblem(list: Redirect[], now: Redirect[], site: WebsiteAddresses): string | null {
  const key = (p: string) => p.toLowerCase();
  if (list.length > MOST) return `There can be ${MOST} redirects at most.`;
  const from = new Map(list.map((r) => [key(r.from), r]));
  const known = new Set(now.map((r) => `${r.from} ${r.to}`));
  const seen = new Set<string>();
  for (const [i, r] of list.entries()) {
    const at = `Redirect ${i + 1}`;
    const shape = shapeProblem(r.from);
    if (shape) return `${at}: the old address ${shape}.`;
    const target = shapeProblem(r.to);
    if (target) return `${at}: the new address ${target}.`;
    if (key(r.from) === key(r.to)) return `${at}: ${r.from} would lead to itself.`;
    if (seen.has(key(r.from))) return `${at}: ${r.from} is in the list twice.`;
    seen.add(key(r.from));
    const next = from.get(key(r.to));
    if (next) return key(next.to) === key(r.from) ? `${at}: ${r.from} and ${r.to} would lead to each other in a circle.` : `${at}: ${r.to} is itself an old address in this list, which would make a chain. Use ${next.to}.`;
  }
  for (const [i, r] of list.entries()) {
    if (known.has(`${r.from} ${r.to}`)) continue;
    const at = `Redirect ${i + 1}`;
    const page = site.pageLike(r.from);
    if (page) return `${at}: the old address ${r.from} is a page of the website${page === r.from ? '' : ` (${page})`}. People could not open it any more.`;
    if (site.isFile(r.from)) return `${at}: the old address ${r.from} is used by the website itself.`;
    const already = site.leadsTo(r.from);
    if (already) return `${at}: the old address ${r.from} already leads to ${already}. That redirect is in the website's code and cannot be changed here.`;
    const why = pageProblem(r.to, site);
    if (why) return `${at}: the new address ${why}.`;
  }
  return null;
}

/** Why a link cannot lead to this address of the website, or null */
export function pageProblem(p: string, site: WebsiteAddresses): string | null {
  // first: a redirect wins over a page with the same address
  const to = site.leadsTo(p);
  if (to) return `${p} is an old address that leads to ${to}${site.isPage(to) ? `. Use ${to}` : ''}`;
  if (site.isPage(p)) return null;
  const page = site.pageLike(p);
  return `${p} is not a page of the website${page ? `. Did you mean ${page}` : ''}`;
}

/** The new address when `path` (or, with `below`, something under it) is an old address in the file: a new page there could never be opened */
export function ownRedirectAt(text: string | undefined, path: string, below = false): string | null {
  const p = path.toLowerCase();
  return (text ? redirectsOf(text) : []).find((r) => r.from.toLowerCase() === p || (below && r.from.toLowerCase().startsWith(p)))?.to ?? null;
}
