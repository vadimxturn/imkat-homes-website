// Where the site's content files are read and written.
//   GitHub (deployed): GITHUB_TOKEN, GITHUB_REPO ("owner/name"), GITHUB_BRANCH (default main). Each Publish is one
//     commit; Vercel then rebuilds the site with all its checks.
//   Local (development, when GITHUB_TOKEN is not set): the repository this app sits in (CONTENT_ROOT, default ..),
//     written to disk, not committed.
// Every file carries its git blob id (`sha`): a write names the id it was based on and is refused when the file has
// changed since (someone re-copied the page from live, or another session edited it).
import { AsyncLocalStorage } from 'node:async_hooks';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { APIError } from 'payload';
import { isLocalDb } from '../localDb';

export interface StoredFile { path: string; text: string; sha: string }
export interface ContentStore {
  name: string;
  read(file: string): Promise<StoredFile | null>;
  list(dir: string): Promise<string[]>;
  write(file: string, text: string, baseSha: string, message: string): Promise<string>;
}

export class ConflictError extends Error {}

/** The id git (and GitHub) gives a file's content */
export const blobSha = (text: string) => {
  const buf = Buffer.from(text, 'utf8');
  return crypto.createHash('sha1').update(`blob ${buf.length}\0`).update(buf).digest('hex');
};

function localStore(root: string): ContentStore {
  const abs = (f: string) => {
    const p = path.resolve(root, f);
    if (!p.startsWith(path.resolve(root) + path.sep)) throw new Error(`outside the content root: ${f}`);
    return p;
  };
  return {
    name: `local files (${path.resolve(root)})`,
    async read(file) {
      try {
        const text = await fs.readFile(abs(file), 'utf8');
        return { path: file, text, sha: blobSha(text) };
      } catch (e: any) {
        if (e.code === 'ENOENT') return null;
        throw e;
      }
    },
    async list(dir) {
      const names = await fs.readdir(abs(dir)).catch((e) => (e.code === 'ENOENT' ? [] : Promise.reject(e)));
      return names.sort().map((f) => `${dir}/${f}`);
    },
    async write(file, text, baseSha) {
      // the online database with files on this computer: the CMS would say "published" and the site would never get it
      if (!isLocalDb()) {
        throw new APIError('Not published: this CMS uses the online database but has no GITHUB_TOKEN, so the website would not get the change. Edit in the online CMS instead, or add GITHUB_TOKEN to its settings.', 409, null, true);
      }
      const now = await this.read(file);
      if (now && now.sha !== baseSha) throw new ConflictError(`${file} changed on disk since it was imported`);
      // a new file (a new franchise): baseSha is empty
      await fs.mkdir(path.dirname(abs(file)), { recursive: true });
      await fs.writeFile(abs(file), text);
      return blobSha(text);
    },
  };
}

function githubStore(token: string, repo: string, branch: string): ContentStore {
  const api = async (url: string, init: RequestInit = {}) => {
    const res = await fetch(`https://api.github.com/repos/${repo}/contents/${url}`, {
      ...init,
      headers: { ...(token && { Authorization: `Bearer ${token}` }), Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...init.headers },
      cache: 'no-store',
    });
    return res;
  };
  const enc = (f: string) => f.split('/').map(encodeURIComponent).join('/');
  return {
    name: `GitHub ${repo}@${branch}`,
    async read(file) {
      const res = await api(`${enc(file)}?ref=${encodeURIComponent(branch)}`);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`GitHub read ${file}: ${res.status} ${await res.text()}`);
      const j = await res.json();
      let text: string;
      if (j.content && j.encoding === 'base64') text = Buffer.from(j.content, 'base64').toString('utf8');
      else {
        // files over 1 MB come without content
        const raw = await api(`${enc(file)}?ref=${encodeURIComponent(branch)}`, { headers: { Accept: 'application/vnd.github.raw' } });
        text = await raw.text();
      }
      return { path: file, text, sha: j.sha };
    },
    async list(dir) {
      const res = await api(`${enc(dir)}?ref=${encodeURIComponent(branch)}`);
      if (res.status === 404) return [];
      if (!res.ok) throw new Error(`GitHub list ${dir}: ${res.status} ${await res.text()}`);
      return ((await res.json()) as { path: string }[]).map((f) => f.path).sort();
    },
    async write(file, text, baseSha, message) {
      const res = await api(enc(file), {
        method: 'PUT',
        body: JSON.stringify({ message, content: Buffer.from(text, 'utf8').toString('base64'), sha: baseSha || undefined, branch }),
      });
      if (res.status === 409 || res.status === 422) throw new ConflictError(`${file} changed on GitHub since it was imported`);
      if (!res.ok) throw new Error(`GitHub write ${file}: ${res.status} ${await res.text()}`);
      return (await res.json()).content.sha as string;
    },
  };
}

/** Reads the website's public repository without a token. The preview of a draft only needs to read (src/preview/) */
function publicStore(repo: string, branch: string): ContentStore {
  const github = githubStore('', repo, branch);
  return {
    ...github,
    name: `GitHub ${repo}@${branch}, read only`,
    async read(file) {
      const res = await fetch(`https://raw.githubusercontent.com/${repo}/${encodeURIComponent(branch)}/${file.split('/').map(encodeURIComponent).join('/')}`, { cache: 'no-store' });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`GitHub read ${file}: ${res.status}`);
      const text = await res.text();
      return { path: file, text, sha: blobSha(text) };
    },
    async write() {
      throw new Error('This store only reads.');
    },
  };
}

const capturing = new AsyncLocalStorage<ContentStore>();
/**
 * Runs `work` with a store that keeps what it writes instead of writing it: contentStore() gives everything inside
 * `work` this one. Returns the files as they would be. Used by the preview of a draft: nothing reaches the website.
 */
export async function captureWrites(work: () => Promise<unknown>): Promise<Map<string, string>> {
  const { GITHUB_TOKEN, GITHUB_REPO, GITHUB_BRANCH } = process.env;
  const real = !GITHUB_TOKEN && GITHUB_REPO && !isLocalDb() ? publicStore(GITHUB_REPO, GITHUB_BRANCH || 'main') : contentStore();
  const files = new Map<string, string>();
  await capturing.run(
    {
      name: `kept, not written (${real.name})`,
      async read(file) {
        const text = files.get(file);
        return text === undefined ? real.read(file) : { path: file, text, sha: blobSha(text) };
      },
      async list(dir) {
        const own = [...files.keys()].filter((f) => path.posix.dirname(f) === dir);
        return [...new Set([...(await real.list(dir)), ...own])].sort();
      },
      async write(file, text) {
        files.set(file, text);
        return blobSha(text);
      },
    },
    work,
  );
  return files;
}

let store: ContentStore | undefined;
export function contentStore(): ContentStore {
  const kept = capturing.getStore();
  if (kept) return kept;
  if (store) return store;
  const { GITHUB_TOKEN, GITHUB_REPO, GITHUB_BRANCH, CONTENT_ROOT } = process.env;
  if (GITHUB_TOKEN) {
    if (!GITHUB_REPO) throw new Error('GITHUB_REPO ("owner/name") is needed with GITHUB_TOKEN');
    return (store = githubStore(GITHUB_TOKEN, GITHUB_REPO, GITHUB_BRANCH || 'main'));
  }
  return (store = localStore(CONTENT_ROOT || path.resolve(process.cwd(), '..')));
}
