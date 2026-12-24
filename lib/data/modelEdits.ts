// The values of the model plans (content/model-pages/<site>/<slug>.json, edited in the CMS), and the plan's cards on other
// pages: a card copied from live is written again where the plan has another value by now.
import fs from 'node:fs';
import path from 'node:path';
import { pageCopies } from '@/lib/data/pageCopies';
import { modelChanges, writeModelCards, type CardFields, type ModelFields } from '@/lib/html/modelFields.mjs';
import type { SiteId } from '@/types/content';
import { withMainPhone } from '@/lib/text/phone';

export interface ModelFile extends ModelFields {
  path: string;
}
const DIR = path.join(process.cwd(), 'content', 'model-pages');

const files = new Map<SiteId, ModelFile[]>();
export function modelFiles(site: SiteId): ModelFile[] {
  let found = files.get(site);
  if (!found) {
    found = fs.readdirSync(path.join(DIR, site)).filter((x) => x.endsWith('.json')).map((f) => {
      const e = withMainPhone(JSON.parse(fs.readFileSync(path.join(DIR, site, f), 'utf8'))) as ModelFile;
      if (!e.path || !e.name || !e.heroPhoto || !e.floorPlan?.url || !e.styles?.length || e.styles.some((s) => !s.name || !s.url))
        throw new Error(`content/model-pages/${site}/${f}: path, name, the photos and at least one style are needed`);
      return e;
    });
    files.set(site, found);
  }
  return found;
}

let edits: Map<string, { was: CardFields; now: CardFields }> | undefined;
/** The plans whose cards have another value than the copied ones, by address */
function edited() {
  if (edits) return edits;
  edits = new Map();
  for (const site of ['main', 'reno'] as const)
    for (const now of modelFiles(site)) {
      const was = pageCopies('models', site).get(now.path)?.was;
      if (!was) throw new Error(`${now.path}: no file in content/page-copies/models/${site}/ (scripts/extract-copies.mjs)`);
      if (modelChanges(was, now).length) edits.set(now.path, { was, now });
    }
  return edits;
}

/** Plan cards with the same values as the plan pages */
export function withModelCards(html: string): string {
  if (!html.includes('model-card">') || !edited().size) return html;
  return writeModelCards(html, (p) => edited().get(p) ?? null);
}
