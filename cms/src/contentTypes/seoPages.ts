// Convert and byte-for-byte round-trip helpers for SEO metadata in:
//   content/wp/pages.json (main, 343 pages)
//   content/wp/pages-reno.json (reno, 244 pages)
import { pyJsonStringify } from './cmsLists';

export const SEO_FILES = {
  main: 'content/wp/pages.json',
  reno: 'content/wp/pages-reno.json',
} as const;

type Obj = Record<string, any>;

function indent0Stringify(val: unknown): string {
  if (val === null || typeof val !== 'object') return JSON.stringify(val);
  if (Array.isArray(val)) {
    if (!val.length) return '[]';
    return '[\n' + val.map(indent0Stringify).join(',\n') + '\n]';
  }
  const entries = Object.entries(val as Obj);
  if (!entries.length) return '{}';
  return '{\n' + entries.map(([k, v]) => `${JSON.stringify(k)}: ${indent0Stringify(v)}`).join(',\n') + '\n}';
}

export function seoPageFromEntry(site: 'main' | 'reno', pathKey: string, entry: Obj) {
  return {
    key: `${site}:${pathKey}`,
    site,
    path: pathKey,
    pageId: entry.id ?? '',
    title: entry.title ?? '',
    description: entry.description ?? '',
    ogImage: entry.ogImage ?? '',
    robots: entry.robots ?? '',
  };
}

export function seoPagesJsonFromEdit(
  source: string,
  pathKey: string,
  edit: { title?: string; description?: string; ogImage?: string; robots?: string },
): { text: string; changed: boolean } {
  const obj = JSON.parse(source) as Record<string, Obj>;
  const orig = obj[pathKey];
  if (!orig) return { text: source, changed: false };

  const updated: Obj = {};
  let diff = false;
  for (const k of Object.keys(orig)) {
    if (k === 'title' || k === 'description' || k === 'ogImage' || k === 'robots') {
      const nextVal = edit[k] ?? orig[k] ?? '';
      if (nextVal !== (orig[k] ?? '')) diff = true;
      updated[k] = nextVal;
    } else {
      updated[k] = orig[k];
    }
  }
  if (!diff) return { text: source, changed: false };

  const nextObj: Record<string, Obj> = {};
  for (const k of Object.keys(obj)) {
    nextObj[k] = k === pathKey ? updated : obj[k];
  }
  const eol = source.endsWith('\n') ? '\n' : '';
  const text = (source.includes('\n') ? indent0Stringify(nextObj) : pyJsonStringify(nextObj)) + eol;
  return { text, changed: text !== source };
}
