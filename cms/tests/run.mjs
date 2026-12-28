// The CMS tests, in one command: npm test (in cms/). What they check: tests/cms.test.ts and tests/preview.test.ts; one of
// them alone: node tests/run.mjs preview
// Needs Postgres on this computer: DATABASE_URL in cms/.env says where. The tests never use that database itself, nor
// this folder's content/: they make a new, empty database beside it and a copy of the content files, and remove both.
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const cms = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
try {
  process.loadEnvFile(path.join(cms, '.env'));
} catch {}

const stop = (why) => {
  console.error(`The tests did not start: ${why}`);
  process.exit(2);
};
let url;
try {
  url = new URL(process.env.DATABASE_URL || '');
} catch {
  stop('DATABASE_URL in cms/.env is missing or not an address, such as postgres://localhost:5432/imkat_cms');
}
// "?host=" would send the connection to another computer than the address says
if (!/^postgres(ql)?:$/.test(url.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || url.searchParams.has('host') || url.searchParams.has('hostaddr'))
  stop('DATABASE_URL is not a database on this computer. The tests run only against localhost.');

const name = `imkat_cms_tests_${process.pid}_${randomBytes(3).toString('hex')}`;
const at = (db) => Object.assign(new URL(url), { pathname: `/${db}` }).href;
const sql = async (text) => {
  const client = new pg.Client({ connectionString: at('postgres') });
  await client.connect();
  try {
    await client.query(text);
  } finally {
    await client.end();
  }
};

const tests = ['cms', 'preview'].filter((t) => !process.argv[2] || t === process.argv[2]);
if (!tests.length) stop(`there is no test called ${process.argv[2]}.`);

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'imkat-cms-tests-'));
const env = {
  ...process.env,
  DATABASE_URL: at(name),
  CONTENT_ROOT: root,
  PAYLOAD_SECRET: randomBytes(32).toString('hex'),
  // the tables come from the migrations, as online
  NODE_ENV: 'production',
  // empty, not absent: cms/.env would fill them in again
  GITHUB_TOKEN: '',
  BLOB_READ_WRITE_TOKEN: '',
  S3_BUCKET: '',
};
const payload = (what, args, quiet) => {
  const from = Date.now();
  const r = spawnSync(process.execPath, [path.join(cms, 'node_modules/payload/bin.js'), ...args], { cwd: cms, env, encoding: 'utf8', stdio: quiet ? 'pipe' : 'inherit', maxBuffer: 1e9 });
  if (r.status !== 0 && quiet) console.error(r.stdout, r.stderr);
  if (r.status !== 0) console.error(`${what}: failed`);
  else console.log(`${what}: ${Math.round((Date.now() - from) / 1000)} s`);
  return r.status === 0;
};

let made = false;
let good = false;
try {
  await sql(`CREATE DATABASE "${name}"`);
  made = true;
  const site = path.resolve(cms, '..');
  fs.cpSync(fs.realpathSync(path.join(site, 'content')), path.join(root, 'content'), { recursive: true });
  fs.copyFileSync(path.join(site, 'redirects.mjs'), path.join(root, 'redirects.mjs'));
  good = payload('migrations on an empty database', ['migrate'], true) && payload('import of the content files', ['run', 'scripts/import-all.ts'], true);
  // each one runs, also after the other failed
  if (good) good = tests.map((t) => payload(`tests (${t})`, ['run', `tests/${t}.test.ts`], false)).every(Boolean);
} catch (e) {
  console.error(made ? e : `No test database: ${e.message}`);
} finally {
  if (made) await sql(`DROP DATABASE "${name}" WITH (FORCE)`).catch((e) => console.error(`${name} was not removed: ${e.message}`));
  fs.rmSync(root, { recursive: true, force: true });
}
process.exitCode = good ? 0 : 1;
