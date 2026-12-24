// The interior package pages in the client's own design (content/client-design.json): his finish lists
// (content/extra/packages.json, edited in the CMS), for components/templates/ClientPackageTemplate.tsx
import file from '@/content/extra/packages.json';
import { getLivePage } from '@/lib/data/livePages';
import { ContentError } from '@/lib/data/validate';
import type { FaqItem } from '@/components/sections/shared/FaqSection';
import type { PagePath } from '@/types/content';
import type { FaqHead } from '@/types/templates';
import { withMainPhone } from '@/lib/text/phone';

export interface ClientPackage {
  n: number;
  name: string;
  /** The opening text */
  overview: string;
  /** The finishes in one line, on the cards of the other packages */
  summary: string;
  photo: string;
  sections: { title: string; items: { label: string; value: string; images: string[] }[] }[];
}
const packages = withMainPhone(file as unknown as Record<PagePath, ClientPackage>);
const siteOf = (p: string) => (p.startsWith('/reno/') ? '/reno' : '');

export const getClientPackage = (p: string): ClientPackage | undefined => packages[p as PagePath];

/** The other packages of the same site, with their addresses */
export const otherPackages = (p: string) => (Object.entries(packages) as [PagePath, ClientPackage][]).filter(([o]) => o !== p && siteOf(o) === siteOf(p));

/** The questions under a package: those of the site's Interior page. `base`: "/reno" or "" */
export function packageQuestions(base: string): { head: FaqHead; items: FaqItem[] } {
  const faq = getLivePage(`${base}/interior/`)?.sections.faq as { head: FaqHead; items: FaqItem[] } | undefined;
  if (!faq?.items?.length) throw new ContentError(`content/live-pages/interior/: ${base}/interior/ has no questions for the package pages`);
  return faq;
}
