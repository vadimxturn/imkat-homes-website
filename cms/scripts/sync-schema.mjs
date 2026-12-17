// Copies the shape of the live city layouts (sections, widget names and kinds, not the values) from
// ../content/city-pages/layouts/ into src/cityPages/schema.json, which the CMS fields are generated from.
// Run by `npm run build` and `npm run dev`. If the file changes, the database needs a migration (docs/cms.md).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(here, '../../content/city-pages/layouts');
const out = path.resolve(here, '../src/cityPages/schema.json');
const check = process.argv.includes('--check');

const schema = {};
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  const l = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  schema[l.layout] = l.sections.map(({ name }) => ({
    name,
    fields: Object.entries(l.fields[name] ?? {}).map(([field, { kind, optional }]) => ({ name: field, kind, optional })),
  }));
}
const text = JSON.stringify(schema, null, 1) + '\n';
const old = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
if (old === text) console.log('schema.json up to date');
else if (check) {
  console.error('src/cityPages/schema.json differs from content/city-pages/layouts: run `node scripts/sync-schema.mjs`, then create a migration');
  process.exit(1);
} else {
  fs.writeFileSync(out, text);
  console.log('schema.json written: the CMS fields changed, create a migration (docs/cms.md)');
}
