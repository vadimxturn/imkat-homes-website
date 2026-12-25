// An encrypted copy of the CMS database. How to use it, and what to do after an accident: docs/cms-backup.md
//   npm run backup                    copies the database in DATABASE_URL into the folder BACKUP_DIR
//   npm run backup:check -- <file>    restores a copy into a new database on this computer, counts, and removes it
//   npm run backup:restore -- <file>  restores a copy into the database in DATABASE_URL, only when that one is empty
// Settings (cms/.env): DATABASE_URL, BACKUP_DIR, BACKUP_PASSWORD. pg_dump and pg_restore must be installed.
//
// The copy holds user accounts, so its content is never on the disk unencrypted: pg_dump writes into the encryption, and
// the decryption into pg_restore. No message names the database's address or password.
//
// The file: MAGIC, salt (16), password check (16), iv (12), the encrypted part, tag (16). The encrypted part (AES-256-GCM,
// key from BACKUP_PASSWORD with scrypt) is a length (4), JSON about the copy with the rows of each table, and pg_dump's
// own "custom" format. A changed byte anywhere fails the tag, which is checked before anything is restored.
import { spawn, spawnSync } from 'node:child_process';
import { createCipheriv, createDecipheriv, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const MAGIC = Buffer.from('IMKAT CMS copy 1\n');
const SALT = 16;
const CHECK = 16;
const IV = 12;
const TAG = 16;
const HEADER = MAGIC.length + SALT + CHECK + IV;
const MAX_ABOUT = 5_000_000;

/** A message for the person at the keyboard, without a stack */
class Stop extends Error {}
const stop = (why) => {
  throw new Stop(why);
};

try {
  process.loadEnvFile(path.join(path.dirname(fileURLToPath(import.meta.url)), '../.env'));
} catch {}

// ---- settings

function setting(name) {
  const value = process.env[name]?.trim();
  return value || stop(`${name} is not set. Add it to cms/.env (docs/cms-backup.md says what it is).`);
}

function password() {
  const value = setting('BACKUP_PASSWORD');
  return value.length >= 16 ? value : stop('BACKUP_PASSWORD is too short: at least 16 characters. "openssl rand -base64 24" makes a good one. Keep it in a password manager: without it no copy can be opened.');
}

function databaseUrl() {
  let url;
  try {
    url = new URL(setting('DATABASE_URL'));
  } catch (e) {
    if (e instanceof Stop) throw e;
  }
  if (!url || !/^postgres(ql)?:$/.test(url.protocol) || !url.hostname) stop('DATABASE_URL is not a Postgres address. If the password has @ # / ? or %, URL-encode it.');
  // "?host=" would send the connection to another computer than the address says
  if (url.searchParams.has('host') || url.searchParams.has('hostaddr')) stop('DATABASE_URL has a "host" setting after the "?". Put the host in the address itself.');
  if (url.port === '6543') stop("DATABASE_URL uses Supabase's transaction pooler (port 6543), which cannot make a copy. Use the Session pooler address, port 5432.");
  return url;
}
const isLocal = (url) => ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
const at = (url, db) => Object.assign(new URL(url), { pathname: `/${db}` });

/** The folder for the copies: it must exist, and be in no git repository (this one is public) */
function backupDir() {
  const given = setting('BACKUP_DIR');
  if (!path.isAbsolute(given)) stop('BACKUP_DIR must be a full path that starts with "/" ("~" does not work here).');
  let dir;
  try {
    dir = fs.realpathSync(given);
    if (!fs.statSync(dir).isDirectory()) dir = undefined;
  } catch {}
  if (!dir) stop('The folder in BACKUP_DIR does not exist. Make it first, or connect the disk it is on.');
  for (let up = dir; ; up = path.dirname(up)) {
    if (fs.existsSync(path.join(up, '.git'))) stop(`BACKUP_DIR is inside a git repository (${up}). A copy holds user accounts and must never get into one. Choose another folder.`);
    if (up === path.dirname(up)) return dir;
  }
}

// ---- the database

const secure = (url) => !isLocal(url) || !['', 'disable', 'allow', 'prefer'].includes(url.searchParams.get('sslmode') ?? '');
const verified = (url) => ['verify-ca', 'verify-full'].includes(url.searchParams.get('sslmode') ?? '');

/** What may not be shown: the address, and what is in it */
function hide(text, url) {
  const parts = [url.href, url.hostname, decodeURIComponent(url.password), url.password, url.username.includes('.') ? decodeURIComponent(url.username) : ''];
  let out = String(text).replace(/connection to server at .*? failed:/g, 'connection failed:');
  for (const part of parts.filter((p) => p.length > 2)) out = out.replaceAll(part, '[hidden]');
  return out.replace(/\b\d{1,3}(\.\d{1,3}){3}\b/g, '[hidden]').trim();
}

async function connect(url) {
  const client = new pg.Client({
    host: url.hostname.replace(/^\[|\]$/g, ''),
    port: Number(url.port) || 5432,
    database: decodeURIComponent(url.pathname.slice(1)) || 'postgres',
    ...(url.username && { user: decodeURIComponent(url.username) }),
    ...(url.password && { password: decodeURIComponent(url.password) }),
    // an online database is only read over an encrypted connection
    ssl: secure(url) ? { rejectUnauthorized: verified(url) } : false,
    connectionTimeoutMillis: 20_000,
  });
  client.on('error', () => {}); // the next query fails and says so
  try {
    await client.connect();
  } catch (e) {
    stop(`No connection to the database in DATABASE_URL: ${hide(e.message || e.code, url)}`);
  }
  return client;
}

/** For pg_dump and pg_restore: the address goes in the environment, because other users can see a command's arguments */
function pgEnv(url) {
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('PG') && !['DATABASE_URL', 'BACKUP_PASSWORD'].includes(k)));
  return {
    ...env,
    LC_ALL: 'C',
    PGHOST: url.hostname.replace(/^\[|\]$/g, ''),
    PGPORT: url.port || '5432',
    PGDATABASE: decodeURIComponent(url.pathname.slice(1)) || 'postgres',
    ...(url.username && { PGUSER: decodeURIComponent(url.username) }),
    ...(url.password && { PGPASSWORD: decodeURIComponent(url.password) }),
    PGSSLMODE: secure(url) ? (verified(url) ? url.searchParams.get('sslmode') : 'require') : 'prefer',
    PGCONNECT_TIMEOUT: '20',
  };
}

const serverMajor = async (client) => Math.floor(Number((await client.query('SHOW server_version_num')).rows[0].server_version_num) / 10000);

function toolMajor(tool) {
  const r = spawnSync(tool, ['--version'], { encoding: 'utf8' });
  if (r.error || r.status !== 0) stop(`${tool} was not found on this computer. It comes with Postgres: "brew install postgresql@17" on a Mac, and its "bin" folder has to be in PATH.`);
  return Number(r.stdout.match(/(\d+)(\.\d+)?/)[1]);
}
function needTool(tool, major, why) {
  const own = toolMajor(tool);
  if (own < major) stop(`${tool} on this computer is version ${own}, ${why} version ${major}. Install Postgres ${major} or newer ("brew install postgresql@${major}") and put its "bin" folder first in PATH.`);
}

/** The rows of every table of the CMS. Its tables are all in "public"; Supabase's own schemas are not copied. */
async function countRows(client) {
  const { rows } = await client.query("SELECT relname AS name FROM pg_class WHERE relkind IN ('r', 'p') AND NOT relispartition AND relnamespace = 'public'::regnamespace ORDER BY relname COLLATE \"C\"");
  const out = {};
  for (const { name } of rows) out[name] = Number((await client.query(`SELECT count(*) AS n FROM public."${name.replaceAll('"', '""')}"`)).rows[0].n);
  return out;
}
const total = (tables) => `${Object.keys(tables).length} tables, ${Object.values(tables).reduce((a, b) => a + b, 0)} rows`;

// ---- programs, and stopping with Ctrl+C: what is half done is still removed

let child;
let stopped = false;
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP'])
  process.on(signal, () => {
    stopped = true;
    child?.kill();
  });

/** Starts a Postgres program; `done` waits for its end and fails with its own message, without the address */
function start(tool, args, url, stdio) {
  if (stopped) stop('Stopped.');
  const run = spawn(tool, args, { env: pgEnv(url), stdio: [...stdio, 'pipe'] });
  child = run;
  let errors = '';
  run.stderr.on('data', (d) => (errors = (errors + d).slice(-4000)));
  const ended = new Promise((resolve) => {
    run.on('error', (e) => resolve(e.code ?? e.message));
    run.on('close', (code) => resolve(code));
  });
  return {
    run,
    done: async () => {
      const code = await ended;
      child = undefined;
      if (stopped) stop('Stopped.');
      if (code !== 0) stop(`${tool} failed: ${hide(errors, url) || code}`);
    },
  };
}

// ---- the file

function keys(pass, salt) {
  const made = scryptSync(pass.normalize('NFC'), salt, 32 + CHECK, { N: 2 ** 17, r: 8, p: 1, maxmem: 2 ** 28 });
  return { key: made.subarray(0, 32), check: made.subarray(32) };
}

/** Checks the whole file, then gives what it says about the copy, and a way to read the dump in it */
async function openCopy(given, pass) {
  // npm runs this in cms/; a relative path is meant from where the command was typed
  const file = path.resolve(process.env.INIT_CWD || process.cwd(), given);
  let handle;
  try {
    handle = fs.openSync(file, 'r');
  } catch (e) {
    stop(`The copy cannot be read (${e.code}): ${file}`);
  }
  const head = Buffer.alloc(HEADER);
  const tag = Buffer.alloc(TAG);
  let size;
  try {
    size = fs.fstatSync(handle).size;
    if (!fs.fstatSync(handle).isFile() || fs.readSync(handle, head, 0, HEADER, 0) < MAGIC.length || !head.subarray(0, MAGIC.length).equals(MAGIC)) stop('This file is not a copy made by "npm run backup", or its beginning is damaged.');
    if (size <= HEADER + TAG) stop('The copy is damaged: the file is cut off. Use another copy.');
    fs.readSync(handle, tag, 0, TAG, size - TAG);
  } finally {
    fs.closeSync(handle);
  }
  const part = (from, length) => head.subarray(MAGIC.length + from, MAGIC.length + from + length);
  const { key, check } = keys(pass, part(0, SALT));
  if (!timingSafeEqual(check, part(SALT, CHECK))) stop('Wrong password: BACKUP_PASSWORD is not the one this copy was made with. (If you are sure it is, the beginning of the file is damaged.)');

  async function* plain() {
    const decipher = createDecipheriv('aes-256-gcm', key, part(SALT + CHECK, IV)).setAAD(head).setAuthTag(tag);
    for await (const chunk of fs.createReadStream(file, { start: HEADER, end: size - TAG - 1 })) yield decipher.update(chunk);
    let rest;
    try {
      rest = decipher.final();
    } catch {
      stop('The copy is damaged: its content is not what was saved. Use another copy.');
    }
    yield rest;
  }

  // the first reading only checks; nothing of the file is used before its tag is right
  let first = Buffer.alloc(0);
  for await (const chunk of plain()) if (first.length < 4 + MAX_ABOUT) first = Buffer.concat([first, chunk]);
  const from = 4 + first.readUInt32BE(0);
  const about = JSON.parse(first.subarray(4, from).toString('utf8'));
  return {
    about,
    async *dump() {
      let skip = from;
      for await (const chunk of plain()) {
        if (skip < chunk.length) yield chunk.subarray(skip);
        skip = Math.max(0, skip - chunk.length);
      }
    },
  };
}

/** All or nothing: an error leaves the database as empty as it was */
async function restoreInto(url, copy) {
  // "--schema" leaves out the schema "public" itself, which every new database already has
  const { run, done } = start('pg_restore', ['--dbname', decodeURIComponent(url.pathname.slice(1)), '--schema=public', '--no-owner', '--no-privileges', '--single-transaction', '--exit-on-error'], url, ['pipe', 'ignore']);
  let failed;
  await pipeline(copy.dump(), run.stdin).catch((e) => (failed = e));
  if (failed) run.kill();
  if (failed instanceof Stop) throw failed;
  await done(); // pg_restore's own message says more than "broken pipe"
  if (failed) throw failed;
}

function compare(expected, found) {
  const wrong = [];
  for (const name of new Set([...Object.keys(expected), ...Object.keys(found)])) {
    if (expected[name] !== found[name]) wrong.push(`  ${name}: ${expected[name] ?? 'no such table'} in the copy, ${found[name] ?? 'no such table'} restored`);
  }
  if (wrong.length) stop(`The restored database is not the same as the copy:\n${wrong.join('\n')}`);
}

// ---- the three commands

async function backup() {
  const url = databaseUrl();
  const pass = password();
  const dir = backupDir();
  const client = await connect(url);
  const time = new Date().toISOString();
  const file = path.join(dir, `imkat-cms-${time.slice(0, 19).replaceAll(':', '-')}Z.backup`);
  const part = `${file}.part`;
  try {
    const server = await serverMajor(client);
    needTool('pg_dump', server, 'but the database is');
    // the rows are counted in the same moment of the database as pg_dump copies, also while someone is working in the CMS
    await client.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
    await client.query('SET LOCAL idle_in_transaction_session_timeout = 0');
    const tables = await countRows(client);
    if (!tables.users) stop('This database has no CMS in it (no users). No copy was made.');
    const snapshot = (await client.query('SELECT pg_export_snapshot() AS id')).rows[0].id;
    const about = Buffer.from(JSON.stringify({ time, server, pgDump: toolMajor('pg_dump'), tables }));
    const length = Buffer.alloc(4);
    length.writeUInt32BE(about.length);

    const salt = randomBytes(SALT);
    const iv = randomBytes(IV);
    const { key, check } = keys(pass, salt);
    const head = Buffer.concat([MAGIC, salt, check, iv]);
    const cipher = createCipheriv('aes-256-gcm', key, iv).setAAD(head);
    const { run, done } = start('pg_dump', ['--format=custom', '--schema=public', `--snapshot=${snapshot}`], url, ['ignore', 'pipe']);
    await pipeline(
      async function* () {
        yield length;
        yield about;
        yield* run.stdout;
        await done(); // a dump that broke off must not become a copy
      },
      cipher,
      async function* (encrypted) {
        yield head;
        yield* encrypted;
        yield cipher.getAuthTag();
      },
      fs.createWriteStream(part, { flags: 'wx', mode: 0o600, flush: true }),
    );
    fs.renameSync(part, file);
    console.log(`Copy made: ${file}\n${total(tables)}, ${(fs.statSync(file).size / 1e6).toFixed(1)} MB, encrypted.\nCheck it: npm run backup:check -- "${file}"`);
  } finally {
    child?.kill();
    fs.rmSync(part, { force: true });
    await client.end().catch(() => {});
  }
}

/** The copy, after the checks that both restores need */
async function copyFor(given, client) {
  if (!given) stop('Name the copy, for example: npm run backup:check -- /path/to/imkat-cms-2026-12-25T10-00-00Z.backup');
  const copy = await openCopy(given, password());
  needTool('pg_restore', copy.about.pgDump, 'but the copy was made with');
  const server = await serverMajor(client);
  if (server < copy.about.server) stop(`The copy comes from Postgres ${copy.about.server}, but the database to restore into is the older version ${server}.`);
  return copy;
}

async function check(given) {
  const url = databaseUrl();
  if (!isLocal(url)) stop('DATABASE_URL is not a database on this computer. A copy is checked only on localhost: put the local address back in cms/.env.');
  const server = await connect(at(url, 'postgres'));
  const name = `imkat_cms_copy_check_${process.pid}_${randomBytes(3).toString('hex')}`;
  let made = false;
  try {
    const copy = await copyFor(given, server);
    await server.query(`CREATE DATABASE "${name}" TEMPLATE template0`);
    made = true;
    await restoreInto(at(url, name), copy);
    const client = await connect(at(url, name));
    let found;
    try {
      found = await countRows(client);
    } finally {
      await client.end();
    }
    compare(copy.about.tables, found);
    console.log(`The copy of ${copy.about.time} is good: ${total(found)}, the same as when it was made.`);
  } finally {
    if (made) await server.query(`DROP DATABASE "${name}" WITH (FORCE)`).catch((e) => console.error(`The test database ${name} was not removed: ${hide(e.message, url)}`));
    await server.end().catch(() => {});
  }
}

async function restore(given) {
  const url = databaseUrl();
  const client = await connect(url);
  try {
    const there = Object.keys(await countRows(client)).length;
    if (there) stop(`The database in DATABASE_URL is not empty (${there} tables). A copy is restored only into a new, empty database, so nothing is ever overwritten.`);
    const copy = await copyFor(given, client);
    await restoreInto(url, copy);
    const found = await countRows(client);
    compare(copy.about.tables, found);
    console.log(`Restored the copy of ${copy.about.time}: ${total(found)}, the same as when it was made.`);
  } finally {
    await client.end().catch(() => {});
  }
}

const [command, ...args] = process.argv.slice(2);
try {
  if (command === 'make') await backup();
  else if (command === 'check') await check(args[0]);
  else if (command === 'restore') await restore(args[0]);
  else stop('Use: npm run backup, npm run backup:check -- <file>, or npm run backup:restore -- <file>');
} catch (e) {
  let why = e instanceof Stop ? e.message : `${e.code ? `${e.code}: ` : ''}${e.message}`;
  try {
    if (!(e instanceof Stop)) why = hide(why, new URL(process.env.DATABASE_URL));
  } catch {}
  console.error(why);
  process.exitCode = 1;
}
