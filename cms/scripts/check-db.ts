// After an import: every page as the database hands it back writes its file unchanged.
// Run: npx payload run scripts/check-db.ts
import { getPayload } from 'payload';
import config from '@payload-config';
import { fileFromDoc } from '../src/cityPages/files';
import { contentStore } from '../src/cityPages/store';

const payload = await getPayload({ config });
const { docs } = await payload.find({ collection: 'city-pages', limit: 1000, depth: 0, draft: true, pagination: false });
const bad: string[] = [];
for (const doc of docs) {
  const now = await contentStore().read(doc.file as string);
  const { text, changed } = await fileFromDoc(doc as never);
  if (changed.length || text !== now?.text) bad.push(`${doc.path}: ${changed.join(', ') || 'file differs'}`);
}
console.log(`${docs.length} pages read back from the database; ${bad.length} would change`);
if (bad.length) console.log(bad.slice(0, 20).join('\n'));
process.exit(bad.length ? 1 : 0);
