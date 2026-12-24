// The values of the finished projects (content/project-pages/<site>/<slug>.json, edited in the CMS), and the project's
// cards on other pages: a card copied from live is written again where the project has another value by now.
import fs from 'node:fs';
import path from 'node:path';
import { isNew, newProjects } from '@/lib/data/newEntries';
import { pageCopies } from '@/lib/data/pageCopies';
import { projectChanges, writeProjectCards, type CardFields, type ProjectFields } from '@/lib/html/projectFields.mjs';
import type { SiteId } from '@/types/content';
import { withMainPhone } from '@/lib/text/phone';

export interface ProjectFile extends ProjectFields {
  path: string;
}
const DIR = path.join(process.cwd(), 'content', 'project-pages');

const files = new Map<SiteId, ProjectFile[]>();
/** The projects copied from live; those made in the CMS are in lib/data/newEntries.ts */
export function projectFiles(site: SiteId): ProjectFile[] {
  let found = files.get(site);
  if (!found) {
    found = fs.readdirSync(path.join(DIR, site)).filter((f) => f.endsWith('.json')).flatMap((f) => {
      const e = withMainPhone(JSON.parse(fs.readFileSync(path.join(DIR, site, f), 'utf8'))) as ProjectFile;
      if (isNew(e)) return [];
      if (!e.path || !e.title || ![e.topPhotos, e.gallery].every((l) => Array.isArray(l) && l.length && l.every((p) => p.url)))
        throw new Error(`content/project-pages/${site}/${f}: path, title and photos with an address are needed`);
      return e;
    });
    files.set(site, found);
  }
  return found;
}

/** The values of the project at this address, copied from live or made in the CMS */
export function projectValues(p: string): ProjectFields {
  const found = projectFiles(p.startsWith('/reno/') ? 'reno' : 'main').find((e) => e.path === p) ?? newProjects().get(p);
  if (!found) throw new Error(`${p}: no file in content/project-pages/`);
  return found;
}

const cardFields = (e: CardFields): CardFields => ({ title: e.title, location: e.location, area: e.area, bedrooms: e.bedrooms, bathrooms: e.bathrooms, topPhotos: e.topPhotos.slice(0, 1) });

let edits: Map<string, { was: CardFields; now: CardFields }> | undefined;
/** The projects whose cards have another value than the copied ones, by address */
function edited() {
  if (edits) return edits;
  edits = new Map();
  for (const site of ['main', 'reno'] as const)
    for (const e of projectFiles(site)) {
      const copy = pageCopies('projects', site).get(e.path);
      if (!copy) throw new Error(`${e.path}: no file in content/page-copies/projects/${site}/ (scripts/extract-copies.mjs)`);
      const { slides, thumbs } = copy.slider;
      const was = { ...copy.was, topPhotos: [{ url: thumbs[0]!.src, alt: slides[0]!.alt }] };
      const now = cardFields(e);
      if (projectChanges(was, now).length) edits.set(e.path, { was, now });
    }
  return edits;
}

/** Project cards with the same values as the project pages */
export function withProjectCards(html: string): string {
  if (!html.includes('class="project-item') || !edited().size) return html;
  return writeProjectCards(html, (p) => edited().get(p) ?? null);
}
