// Stands in for lib/data/livePages.ts in the live-page tools (site-imports.mjs): the pages are read from their stored
// copies, not from the data the tools are about to write. Only the package pages need the questions of /interior/.
import { getLivePage as written } from '@/lib/data/livePages';

export const getLivePage = (p) => (/^(\/reno)?\/interior\/$/.test(p) ? written(p) : undefined);
