// The HTML of the pages the live page components are made from (scripts/live-pages.py): what the site would draw from
// the stored copies. Prints { address: html } for every address given, or for all when none is; --list prints every address.
import { registerHooks } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
// the site's "@/…" imports and extensionless files, which Next.js resolves by itself
registerHooks({
  resolve(spec, ctx, next) {
    // the pages are read from the stored copies, not from the data this tool is about to write
    if (spec === '@/lib/data/livePages') return { url: 'data:text/javascript,export const getLivePage = () => undefined;', shortCircuit: true };
    const base = spec.startsWith('@/') ? path.join(ROOT, spec.slice(2)) : spec.startsWith('.') && ctx.parentURL && !ctx.parentURL.includes('node_modules') ? path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), spec) : null;
    const file = base && ['', '.js', '.ts', '.mjs', '.json'].map((e) => base + e).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
    return file ? { url: pathToFileURL(file).href, shortCircuit: true } : next(spec, ctx);
  },
  load(url, ctx, next) {
    const own = url.startsWith('file:') && !url.includes('node_modules');
    if (own && url.endsWith('.json')) return { format: 'module', shortCircuit: true, source: `export default ${fs.readFileSync(fileURLToPath(url), 'utf8')}` };
    if (own && url.endsWith('.js')) return { format: 'module', shortCircuit: true, source: fs.readFileSync(fileURLToPath(url), 'utf8') };
    return next(url, ctx);
  },
});
process.chdir(ROOT);
console.warn = () => {};
const { allPaths, getPage, pageHtml } = await import(pathToFileURL(path.join(ROOT, 'lib', 'content.js')).href);
const wanted = process.argv.slice(2);
if (wanted[0] === '--list') {
  fs.writeFileSync(1, JSON.stringify(allPaths()));
  process.exit(0);
}
const out = {};
for (const p of wanted.length ? wanted : allPaths()) {
  const page = getPage(p);
  if (!page) throw new Error(`no page at ${p}`);
  if (wanted.length || !page.template || page.template.type === 'live') out[p] = pageHtml(page.id);
}
fs.writeFileSync(1, JSON.stringify(out));
