// The build of the private project on Vercel that shows one draft (docs/cms-preview.md). Never run it for the website.
//   node scripts/preview/build.mjs --waiting   "Ignored Build Step": 1 builds (a preview waits), 0 skips
//   node scripts/preview/build.mjs             Build Command: takes the draft's files from the CMS, puts them over
//                                              content/, adds the lock (middleware.ts) and builds the website
// Settings: PREVIEW_SECRET, PREVIEW_CMS_URL. The draft's texts are never printed.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const { PREVIEW_SECRET = '', PREVIEW_CMS_URL = '', VERCEL_URL = '' } = process.env;
const waitingOnly = process.argv.includes('--waiting');
const stop = (why, code = 1) => {
  console.error(`Preview: ${why}`);
  process.exit(code);
};
if (PREVIEW_SECRET.length < 32 || !/^https:\/\/|^http:\/\/localhost[:/]/.test(PREVIEW_CMS_URL)) stop('PREVIEW_SECRET or PREVIEW_CMS_URL is missing.', waitingOnly ? 0 : 1);

const ask = (body) =>
  fetch(new URL('/api/draft-preview', PREVIEW_CMS_URL), {
    method: body ? 'POST' : 'GET',
    headers: { authorization: `Bearer ${PREVIEW_SECRET}`, 'content-type': 'application/json' },
    ...(body && { body: JSON.stringify(body) }),
    redirect: 'error',
    signal: AbortSignal.timeout(30_000),
  });

if (waitingOnly) {
  const waiting = await ask().then((r) => (r.ok ? r.json() : null), () => null);
  console.log(waiting?.waiting ? 'Preview: one is waiting.' : 'Preview: none is waiting, no build.');
  process.exit(waiting?.waiting ? 1 : 0);
}

const res = await ask({ action: 'take' }).catch(() => null);
if (!res?.ok) stop(`the CMS gave no draft (${res?.status ?? 'no answer'}).`);
const { id, files } = await res.json();

let good = false;
try {
  if (!/^[0-9a-f]{24}$/.test(id) || !Array.isArray(files) || !files.length) throw new Error('the answer of the CMS is not a draft');
  for (const file of files) {
    // data files only, never code (the same rule as isContentFile in cms/src/preview/files.ts)
    if (!/^content\/(?:[A-Za-z0-9_-][A-Za-z0-9._-]*\/)*[A-Za-z0-9_-][A-Za-z0-9._-]*\.(?:json|html)$/.test(file.path) || typeof file.text !== 'string') throw new Error('a file of the draft is not a content file');
    fs.mkdirSync(path.dirname(path.join(root, file.path)), { recursive: true });
    fs.writeFileSync(path.join(root, file.path), file.text);
  }
  const lock = path.join(root, 'middleware.ts');
  if (fs.existsSync(lock)) throw new Error('middleware.ts exists already');
  const source = fs.readFileSync(path.join(root, 'scripts', 'preview', 'middleware.ts'), 'utf8');
  if (source.split("'__PREVIEW_ID__'").length !== 2) throw new Error('the lock has no place for the id');
  fs.writeFileSync(lock, source.replace('__PREVIEW_ID__', id));
  console.log(`Preview ${id}: ${files.length} file(s) of the draft.`);
  good = spawnSync(process.execPath, [path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next'), 'build'], { cwd: root, stdio: 'inherit' }).status === 0;
  // no build without its lock
  const functions = good && JSON.parse(fs.readFileSync(path.join(root, '.next', 'server', 'functions-config-manifest.json'), 'utf8')).functions;
  if (good && functions['/_middleware']?.matchers?.[0]?.regexp !== '^.*$') {
    good = false;
    console.error('Preview: the build has no lock.');
  }
} catch (e) {
  console.error(`Preview: ${e.message}`);
}
const told = await ask(good ? { action: 'built', id, host: VERCEL_URL } : { action: 'failed', id }).then((r) => r.ok, () => false);
if (!good || !told) stop(good ? 'the CMS did not take the answer.' : 'not built.');
