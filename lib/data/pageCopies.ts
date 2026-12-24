// The files of content/page-copies/ (types/pageCopy.ts)
import fs from 'node:fs';
import path from 'node:path';
import { pagePath, record, text } from '@/lib/data/validate';
import type { SiteId } from '@/types/content';
import type { ModelCopy, PostCopy, ProjectCopy } from '@/types/pageCopy';
import { withMainPhone } from '@/lib/text/phone';

interface Copies { projects: ProjectCopy; models: ModelCopy; posts: PostCopy }
const LISTS: Record<keyof Copies, string[]> = { projects: ['related'], models: ['related'], posts: ['related'] };
const OBJECTS: Record<keyof Copies, string[]> = { projects: ['was', 'cover', 'slider', 'gallery'], models: ['was', 'category', 'floorPlan'], posts: ['was', 'badge', 'image'] };

const loaded = new Map<string, Map<string, unknown>>();
/** The copies of a kind on one site, by address */
export function pageCopies<K extends keyof Copies>(kind: K, site: SiteId): Map<string, Copies[K]> {
  const key = `${kind}/${site}`;
  let found = loaded.get(key);
  if (!found) {
    found = new Map();
    const dir = path.join(process.cwd(), 'content', 'page-copies', kind, site);
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
      const where = `content/page-copies/${key}/${f}`;
      const copy = record(withMainPhone(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))), where);
      const p = pagePath(copy.path, `${where}: path`);
      text(copy, 'id', where);
      text(copy, 'rootClass', where);
      for (const k of OBJECTS[kind]) record(copy[k], `${where}: ${k}`);
      for (const k of LISTS[kind]) if (!Array.isArray(copy[k])) throw new Error(`${where}: ${k} must be a list`);
      found.set(p, copy);
    }
    loaded.set(key, found);
  }
  return found as Map<string, Copies[K]>;
}
