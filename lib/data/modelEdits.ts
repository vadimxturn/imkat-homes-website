// The model plan values edited in the CMS (content/model-pages/<site>/<slug>.json), put into the stored model pages and
// into the plan's cards on every other page. A page whose values are those of its stored copy is not changed at all.
import fs from 'node:fs';
import path from 'node:path';
import { modelChanges, readModel, writeModel, writeModelCards, type ModelFields } from '@/lib/html/modelFields.mjs';

interface ModelFile extends ModelFields {
  path: string;
  /** The stored page the values belong to */
  file: string;
}
interface Edit { was: ModelFields; now: ModelFile; css: string }

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'content', 'model-pages');

/** The page's own stylesheet: the older copies have the photo behind the top of the page there */
function styles(file: string): string {
  const reno = file.includes('/reno/');
  const css = path.join(ROOT, 'public', 'wp', ...(reno ? ['reno'] : []), 'css', 'p', `${path.basename(file, '.html')}.css`);
  return fs.existsSync(css) ? fs.readFileSync(css, 'utf8') : '';
}

let edits: Map<string, Edit> | undefined;
/** The plans whose values are not those of their stored page, by address */
function edited() {
  if (edits) return edits;
  edits = new Map();
  for (const site of ['main', 'reno'])
    for (const f of fs.readdirSync(path.join(DIR, site)).filter((x) => x.endsWith('.json'))) {
      const where = `content/model-pages/${site}/${f}`;
      const now = JSON.parse(fs.readFileSync(path.join(DIR, site, f), 'utf8')) as ModelFile;
      if (!now.path || !now.file || !now.name || !now.heroPhoto || !now.floorPlan?.url || !now.styles?.length || now.styles.some((s) => !s.name || !s.url))
        throw new Error(`${where}: path, file, name, the photos and at least one style are needed`);
      const css = styles(now.file);
      const was = readModel(fs.readFileSync(path.join(ROOT, now.file), 'utf8'), css);
      if (!was) throw new Error(`${now.file}: not a model page of the live layout (node scripts/extract-model-pages.mjs)`);
      if (modelChanges(was, now).length) edits.set(now.path, { was, now, css });
    }
  return edits;
}

/** A stored page (its file under content/) with its plan's values */
export function withModelEdits(file: string, html: string): string {
  if (!/\/(?:reno-)?models-/.test(file)) return html;
  const e = [...edited().values()].find((x) => x.now.file === `content/${file}`);
  return e ? writeModel(html, e.now, e.css) : html;
}

/** Plan cards with the same values as the plan pages */
export function withModelCards(html: string): string {
  if (!html.includes('model-card">') || !edited().size) return html;
  return writeModelCards(html, (p) => edited().get(p) ?? null);
}
