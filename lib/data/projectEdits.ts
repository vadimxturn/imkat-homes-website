// The project values edited in the CMS (content/project-pages/<site>/<slug>.json), put into the stored project pages and
// into the project's cards on every other page. A page whose values are those of its stored copy is not changed at all.
import fs from 'node:fs';
import path from 'node:path';
import { isNew } from '@/lib/data/newEntries';
import { projectChanges, readProject, writeProject, writeProjectCards, type ProjectFields } from '@/lib/html/projectFields.mjs';

interface ProjectFile extends ProjectFields {
  path: string;
  /** The stored page the values belong to */
  file: string;
}
const DIR = path.join(process.cwd(), 'content', 'project-pages');

function load(): ProjectFile[] {
  return ['main', 'reno'].flatMap((site) =>
    fs.readdirSync(path.join(DIR, site)).filter((f) => f.endsWith('.json')).flatMap((f) => {
      const e = JSON.parse(fs.readFileSync(path.join(DIR, site, f), 'utf8')) as ProjectFile;
      if (isNew(e)) return []; // made in the CMS: no stored page (lib/data/newEntries.ts)
      const photos = [e.topPhotos, e.gallery];
      if (!e.path || !e.file || !e.title || !photos.every((l) => Array.isArray(l) && l.length && l.every((p) => p.url)))
        throw new Error(`content/project-pages/${site}/${f}: path, file, title and photos with an address are needed`);
      return e;
    }),
  );
}

let edits: Map<string, { file: string; was: ProjectFields; now: ProjectFile }> | undefined;
/** The projects whose values are not those of their stored page, by address */
function edited() {
  if (edits) return edits;
  edits = new Map();
  for (const now of load()) {
    const was = readProject(fs.readFileSync(path.join(process.cwd(), now.file), 'utf8'));
    if (!was) throw new Error(`${now.file}: not a project page of the live layout (node scripts/extract-project-pages.mjs)`);
    if (projectChanges(was, now).length) edits.set(now.path, { file: now.file, was, now });
  }
  return edits;
}

/** A stored page (its file under content/) with its project's values */
export function withProjectEdits(file: string, html: string): string {
  if (!/\/(?:reno-)?project-/.test(file)) return html;
  const e = [...edited().values()].find((x) => x.file === `content/${file}`);
  return e ? writeProject(html, e.now) : html;
}

/** Project cards with the same values as the project pages */
export function withProjectCards(html: string): string {
  if (!html.includes('class="project-item') || !edited().size) return html;
  return writeProjectCards(html, (p) => edited().get(p) ?? null);
}
