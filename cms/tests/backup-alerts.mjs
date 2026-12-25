// Tests of the database copy (scripts/backup.mjs) and the error emails (src/alerts.ts); npm test runs them after run.mjs.
// Needs Postgres on this computer: DATABASE_URL in cms/.env says where. That database itself is not used: two new ones are
// made beside it and removed again, like the copies. No email leaves this computer (backup-alerts.test.ts).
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
let url;
try {
  url = new URL(process.env.DATABASE_URL || '');
} catch {}
if (!url || !/^postgres(ql)?:$/.test(url.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || url.searchParams.has('host') || url.searchParams.has('hostaddr')) {
  console.error('The tests did not start: DATABASE_URL is not a database on this computer.');
  process.exit(2);
}

const failed = [];
let checks = 0;
function check(what, good, found = '') {
  checks++;
  if (good) return;
  failed.push(what);
  console.log(`  FAILED  ${what}\n          found: ${String(found).slice(0, 600)}`);
}

const at = (db) => Object.assign(new URL(url), { pathname: `/${db}` }).href;
const sql = async (db, text) => {
  const client = new pg.Client({ connectionString: at(db) });
  await client.connect();
  try {
    return (await client.query(text)).rows;
  } finally {
    await client.end();
  }
};
const id = `${process.pid}_${randomBytes(3).toString('hex')}`;
const source = `imkat_cms_tests_${id}_a`;
const restored = `imkat_cms_tests_${id}_b`;
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'imkat-cms-copies-')));
const folder = path.join(root, 'copies');
const password = randomBytes(16).toString('hex');
const login = randomBytes(16).toString('hex');

const env = {
  ...process.env,
  DATABASE_URL: at(source),
  PAYLOAD_SECRET: randomBytes(32).toString('hex'),
  NODE_ENV: 'production',
  BACKUP_DIR: folder,
  BACKUP_PASSWORD: password,
  TEST_LOGIN: login,
  // empty, not absent: cms/.env would fill them in again
  GITHUB_TOKEN: '',
  BLOB_READ_WRITE_TOKEN: '',
  S3_BUCKET: '',
  ALERT_EMAIL: '',
  RESEND_API_KEY: '',
  EMAIL_FROM: '',
};
const node = (args, more = {}) => {
  const r = spawnSync(process.execPath, args, { cwd: cms, env: { ...env, ...more }, encoding: 'utf8', maxBuffer: 1e9 });
  return { ok: r.status === 0, out: `${r.stdout}${r.stderr}` };
};
const run = (command, file, more) => node(['scripts/backup.mjs', command, ...(file ? [file] : [])], more);
const payload = (args, more) => node([path.join(cms, 'node_modules/payload/bin.js'), ...args], more);
const copies = () => fs.readdirSync(folder);
const leftovers = async () => (await sql('postgres', "SELECT datname FROM pg_database WHERE datname LIKE 'imkat_cms_copy_check_%'")).map((r) => r.datname);

/** The command must fail, say why, leave nothing behind, and not show the address or the password */
async function refused(what, says, command, file, more = {}) {
  const before = copies().join();
  const { ok, out } = run(command, file, more);
  check(`${what}: refused`, !ok, out);
  check(`${what}: says why`, says.test(out) && !/\n\s+at /.test(out), out);
  check(`${what}: nothing is left behind`, copies().join() === before, copies());
  const secrets = [more.DATABASE_URL, more.DATABASE_URL && new URL(more.DATABASE_URL).password, password].filter(Boolean);
  check(`${what}: shows no address and no password`, !secrets.some((s) => out.includes(s)), out);
}

try {
  fs.mkdirSync(folder);
  const running = await leftovers();
  await sql('postgres', `CREATE DATABASE "${source}"`);
  await sql('postgres', `CREATE DATABASE "${restored}"`);
  const migrated = payload(['migrate']);
  if (!migrated.ok) throw new Error(migrated.out);
  await refused('a database without users', /no CMS/, 'make');
  const seeded = payload(['run', 'tests/backup-alerts.test.ts'], { TEST_STEP: 'seed' });
  if (!seeded.ok) throw new Error(seeded.out);

  // ---- a good copy
  const made = run('make');
  check('a copy is made', made.ok && copies().length === 1, made.out);
  const file = path.join(folder, copies()[0]);
  const bytes = fs.readFileSync(file);
  check('only the owner of the file can read it', (fs.statSync(file).mode & 0o777) === 0o600);
  check('nothing in the file is readable', !['PGDMP', 'users', '@example.test', 'payload_migrations'].some((t) => bytes.includes(t)));
  check('making a copy shows no password', !made.out.includes(password), made.out);
  const good = run('check', file);
  check('the copy is checked and found good', good.ok && /is good: \d+ tables, \d+ rows/.test(good.out), good.out);
  check('a relative path is read from where the command was typed', run('check', path.basename(file), { INIT_CWD: folder }).ok);
  const back = run('restore', file, { DATABASE_URL: at(restored) });
  check('the copy is restored into an empty database', back.ok, back.out);
  const rows = async (db) => {
    const names = (await sql(db, "SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY 1")).map((r) => r.tablename);
    const [all] = await sql(db, `SELECT ${names.map((n, i) => `(SELECT md5(coalesce(string_agg(t::text, '|' ORDER BY t::text), '')) FROM "${n}" t) AS "${i}"`).join(', ')}`);
    return JSON.stringify([names, all]);
  };
  check('every table has the same content after the restore', (await rows(source)) === (await rows(restored)));
  await refused('restoring into a database that is not empty', /not empty/, 'restore', file, { DATABASE_URL: at(restored) });

  // ---- refusals
  await refused('a wrong password', /Wrong password/, 'check', file, { BACKUP_PASSWORD: 'x'.repeat(20) });
  await refused('a short password', /too short/, 'make', undefined, { BACKUP_PASSWORD: 'short' });
  const bad = path.join(root, 'bad.backup');
  for (const [what, place, says] of [
    ['the first bytes', 3, /not a copy/],
    ['the salt', 20, /Wrong password.*beginning of the file is damaged/s],
    ['the iv', 55, /damaged/],
    ['the encrypted part, first byte', 61, /damaged/],
    ['the encrypted part, in the middle', bytes.length >> 1, /damaged/],
    ['the tag', bytes.length - 1, /damaged/],
  ]) {
    const changed = Buffer.from(bytes);
    changed[place] ^= 1;
    fs.writeFileSync(bad, changed);
    await refused(`one changed byte in ${what}`, says, 'check', bad);
  }
  fs.writeFileSync(bad, bytes.subarray(0, bytes.length - 100));
  await refused('a file that is cut off', /damaged/, 'check', bad);
  fs.writeFileSync(bad, bytes.subarray(0, 50));
  await refused('a file of 50 bytes', /damaged/, 'check', bad);
  fs.writeFileSync(bad, '');
  await refused('an empty file', /not a copy/, 'check', bad);
  await refused('a file that does not exist', /cannot be read/, 'check', path.join(root, 'none.backup'));
  await refused('no file named', /Name the copy/, 'check');
  for (const name of ['DATABASE_URL', 'BACKUP_DIR', 'BACKUP_PASSWORD']) await refused(`no ${name}`, new RegExp(`${name} is not set`), 'make', undefined, { [name]: '' });

  fs.mkdirSync(path.join(root, 'repo/.git'), { recursive: true });
  fs.mkdirSync(path.join(root, 'repo/deep/copies'), { recursive: true });
  fs.symlinkSync(path.join(root, 'repo/deep/copies'), path.join(root, 'link'));
  for (const [what, dir] of [['inside this repository', cms], ['deep inside a repository', path.join(root, 'repo/deep/copies')], ['a link into a repository', path.join(root, 'link')]])
    await refused(`a folder ${what}`, /git repository/, 'make', undefined, { BACKUP_DIR: dir });
  await refused('a folder that does not exist', /does not exist/, 'make', undefined, { BACKUP_DIR: path.join(root, 'nothing') });
  await refused('a relative folder', /full path/, 'make', undefined, { BACKUP_DIR: 'copies' });

  const online = 'postgres://someone:very-secret-word@db.example.test:5432/postgres';
  await refused('checking on a database that is not local', /not a database on this computer/, 'check', file, { DATABASE_URL: online });
  await refused('a local address with another host behind the "?"', /"host" setting/, 'check', file, { DATABASE_URL: `${at(source)}?host=db.example.test` });
  await refused('a database that does not answer', /No connection/, 'make', undefined, { DATABASE_URL: 'postgres://someone:very-secret-word@localhost:1/postgres' });
  await refused("Supabase's transaction pooler", /Session pooler/, 'make', undefined, { DATABASE_URL: online.replace('5432', '6543') });

  // ---- pg_dump: missing, too old, breaking off half way
  const tools = path.join(root, 'tools');
  fs.mkdirSync(tools);
  await refused('no pg_dump', /pg_dump was not found/, 'make', undefined, { PATH: tools });
  await refused('no pg_restore', /pg_restore was not found/, 'check', file, { PATH: tools });
  const tool = (text) => fs.writeFileSync(path.join(tools, 'pg_dump'), `#!/bin/sh\n${text}\n`, { mode: 0o755 });
  tool('echo "pg_dump (PostgreSQL) 9.6.1"');
  await refused('a pg_dump older than the database', /version 9, but the database is version \d+/, 'make', undefined, { PATH: tools });
  tool('[ "$1" = --version ] && echo "pg_dump (PostgreSQL) 99.1" && exit\necho half of a copy\necho "pg_dump: error: connection to server at \\"db.example.test\\" (10.1.2.3), port 5432 failed: gone" >&2\nexit 1');
  await refused('a pg_dump that breaks off', /pg_dump failed: pg_dump: error: connection failed: gone/, 'make', undefined, { PATH: `${tools}:/bin:/usr/bin` });
  const left = (await leftovers()).filter((d) => !running.includes(d));
  check('no test database of backup:check is left', !left.length, left);
  console.log(`${failed.length ? 'FAILED ' : 'ok     '} the database copy: ${checks} checks`);

  // ---- the restored database works, and the error emails
  const alerts = payload(['run', 'tests/backup-alerts.test.ts'], { TEST_STEP: 'alerts', DATABASE_URL: at(restored), ALERT_EMAIL: 'alerts@example.test', RESEND_API_KEY: 'not-a-real-key-1234', EMAIL_FROM: 'IMKAT CMS <cms@example.test>' });
  console.log(alerts.out.trim());
  check('login on the restored copy, and the error emails', alerts.ok, 'see above');
} catch (e) {
  check('the tests run to their end', false, e.stack);
} finally {
  for (const db of [source, restored]) await sql('postgres', `DROP DATABASE IF EXISTS "${db}" WITH (FORCE)`).catch((e) => console.error(`${db} was not removed: ${e.message}`));
  fs.rmSync(root, { recursive: true, force: true });
}
console.log(failed.length ? `\n${failed.length} of ${checks} checks of copy and emails FAILED:\n${failed.map((f) => `- ${f}`).join('\n')}` : `\nall ${checks} checks of the copy passed`);
process.exitCode = failed.length ? 1 : 0;
