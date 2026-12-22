// The client's own designs (content/client-design.json, CLAUDE.md): these pages are drawn as he designed them, not
// from their copy of live (content/wp/recaptured.json) or from the live-layout components (content/city-pages/).
import client from '@/content/client-design.json';
import recaptured from '@/content/wp/recaptured.json';
import { isNewClientDesign } from '@/lib/data/newEntries';

// also a page made in the CMS, when the others of its kind are his design
export const isClientDesign = (p) => Object.hasOwn(client.pages, p) || isNewClientDesign(p);

/** The page's copy of live, unless the client keeps his own design there */
export const liveCopy = (p) => (isClientDesign(p) ? undefined : recaptured[p]);
