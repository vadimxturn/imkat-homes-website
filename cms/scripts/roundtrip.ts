// Checks, without a database, that the CMS writes the city page files back exactly:
//   1. every page file is in the form the CMS writes (Python's json.dumps, indent 1)
//   2. import, then write back with no edit: the same bytes, also when the database hands the fields back with
//      sorted keys and empty values as null (what Postgres does)
//   3. a few edits change only the widget edited
// Run: npm run roundtrip   (reads ../content/city-pages)
import assert from 'node:assert/strict';
import { docFromFile, fileFromDoc, DIR } from '../src/cityPages/files';
import { stringify } from '../src/cityPages/convert';
import { contentStore } from '../src/cityPages/store';

const store = contentStore();
const files = (await store.list(`${DIR}/pages`)).filter((f) => f.endsWith('.json'));

/** What the database gives back: keys sorted (jsonb), empty strings may come back as null */
function asDatabase(v: any): any {
  if (Array.isArray(v)) return v.map((x, i) => (x && typeof x === 'object' ? { id: `row${i}`, ...asDatabase(x) } : asDatabase(x)));
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, asDatabase(v[k])]));
  return v === '' ? null : v;
}

let n = 0;
for (const file of files) {
  const doc = await docFromFile(file, store);
  assert.equal(stringify(JSON.parse(doc.source)), doc.source, `${file} is not in the form the CMS writes`);
  for (const content of [doc.content, asDatabase(doc.content)]) {
    const out = await fileFromDoc({ ...doc, content }, store);
    assert.deepEqual(out.changed, [], `${file}: changed without an edit: ${out.changed.join(', ')}`);
    assert.equal(out.text, doc.source, `${file}: not the same bytes`);
  }
  n++;
}
console.log(`${n} page files: written back unchanged`);

// edits
const doc = await docFromFile(files.find((f) => f.includes('alameda'))!, store);
const key = `l${doc.layout}`;
const c = structuredClone(doc.content) as any;
c[key].hero.title.html = 'Custom ADU Builders in Alameda, CA';
c[key].hero.list1.items.push({ html: 'A new line' });
const out = await fileFromDoc({ ...doc, content: c }, store);
assert.deepEqual(out.changed, ['hero.title', 'hero.list1']);
const before = JSON.parse(doc.source), after = JSON.parse(out.text);
assert.equal(after.sections.hero.title.html, 'Custom ADU Builders in Alameda, CA');
assert.equal(after.sections.hero.list1.items.length, before.sections.hero.list1.items.length + 1);
// everything else as it was
delete before.sections.hero.title; delete after.sections.hero.title;
delete before.sections.hero.list1; delete after.sections.hero.list1;
assert.deepEqual(after, before);

// a widget that came from the layout defaults becomes the page's own, and only it
const fromDefault = Object.keys(c[key].reasons ?? {}).find((f) => !(f in (JSON.parse(doc.source).sections.reasons ?? {})) && typeof c[key].reasons[f] === 'string');
if (fromDefault) {
  const c2 = structuredClone(doc.content) as any;
  c2[key].reasons[fromDefault] = '<p>Edited</p>';
  const o2 = await fileFromDoc({ ...doc, content: c2 }, store);
  assert.deepEqual(o2.changed, [`reasons.${fromDefault}`]);
  assert.equal(JSON.parse(o2.text).sections.reasons[fromDefault], '<p>Edited</p>');
}
console.log('edits: only the edited widgets change');
