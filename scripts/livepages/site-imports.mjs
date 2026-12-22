// The site's "@/…" imports and extensionless files, which Next.js resolves by itself, for the tools that run the site's
// code with node (page-html.mjs, form-data.mjs). Import it before any file of the site.
import { registerHooks } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const STAND_IN = new URL('./copied-pages.mjs', import.meta.url).href;
registerHooks({
  resolve(spec, ctx, next) {
    // the pages are read from the stored copies, not from the data the live-page tools are about to write; a tool that
    // needs the site as it is imports "site-imports.mjs?live"
    if (!import.meta.url.endsWith('?live') && spec === '@/lib/data/livePages' && ctx.parentURL !== STAND_IN) return { url: STAND_IN, shortCircuit: true };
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
