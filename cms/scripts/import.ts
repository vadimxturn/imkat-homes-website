// Loads the city page files into the CMS: new pages are added, pages whose file or layout changed since (re-copied from
// live, edited in git) are refreshed. A page with an unpublished draft is left alone and listed, unless `force`.
// Run: npm run import [-- force]   (payload run drops --flags, so it is a plain word)
import { getPayload } from 'payload';
import config from '@payload-config';
import { DIR, docFromFile, fileFromDoc } from '../src/cityPages/files';
import { contentStore } from '../src/cityPages/store';

const force = process.argv.includes('force');
const payload = await getPayload({ config });
const store = contentStore();
const files = (await store.list(`${DIR}/pages`)).filter((f) => f.endsWith('.json'));
payload.logger.info(`importing ${files.length} city pages from ${store.name}`);

const count = { added: 0, refreshed: 0, same: 0, kept: [] as string[] };
for (const file of files) {
  const data = await docFromFile(file, store);
  const { docs } = await payload.find({ collection: 'city-pages', where: { path: { equals: data.path } }, limit: 1, depth: 0, draft: true });
  const doc = docs[0];
  if (!doc) {
    await payload.create({ collection: 'city-pages', data: { ...data, _status: 'published' }, context: { importing: true }, overrideAccess: true });
    count.added++;
  } else if (doc.fileSha === data.fileSha && !(await fileFromDoc(doc as never, store)).changed.length) count.same++; // not the same when its layout changed
  else if (doc._status === 'draft' && !force) count.kept.push(data.path);
  else {
    await payload.update({ collection: 'city-pages', id: doc.id, data: { ...data, _status: 'published' }, context: { importing: true }, overrideAccess: true });
    count.refreshed++;
  }
}
payload.logger.info(`added ${count.added}, refreshed ${count.refreshed}, unchanged ${count.same}`);
if (count.kept.length) payload.logger.warn(`not refreshed, unpublished draft (add "-- force" to drop it): ${count.kept.join(', ')}`);
process.exit(0);
