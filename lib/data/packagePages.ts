// The interior package pages (content/package-pages.json). The finishes of a package are written once, for both sites.
import data from '@/content/package-pages.json';
import type { Finish, FinishGroup, InteriorPackage } from '@/types/package';
import { withMainPhone } from '@/lib/text/phone';

const finishes = withMainPhone(data.finishes) as Record<string, Record<FinishGroup, Finish[]>>;
const pages = withMainPhone(data.pages) as Record<string, Omit<InteriorPackage, 'site' | 'finishes'>>;

export const packagePaths = Object.keys(pages);

export function getPackagePage(path: string): InteriorPackage | undefined {
  const page = pages[path];
  if (!page) return undefined;
  const own = finishes[page.number];
  if (!own) throw new Error(`content/package-pages.json: no finishes for package ${page.number} (${path})`);
  return { ...page, site: path.startsWith('/reno/') ? 'reno' : 'main', finishes: own };
}
