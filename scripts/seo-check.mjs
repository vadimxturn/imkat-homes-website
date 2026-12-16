#!/usr/bin/env node
// SEO safety net for the rebuild (docs/rebuild-plan.md).
//
//   node scripts/seo-check.mjs snapshot <base-url> [out.json]   record every page's SEO signals
//   node scripts/seo-check.mjs compare  <base-url> [baseline]   check a build against the recorded baseline
//
// Pages checked: every URL in <base>/sitemap.xml, every page in .next/prerender-manifest.json (run it in the
// folder of the build being served), plus every address of the live WordPress site
// (qa/legacy-urls.json), followed through its redirects. A page that changes its title, description,
// canonical, robots, h1, structured data, or loses text or links is reported, and so is a title that a second indexable
// page starts to use (with another canonical). Exit code 1 on any
// "critical" difference, so it can gate a push.
//
// No dependencies: Node 20+ fetch and regular expressions (good enough for the pages this site renders).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const [mode, base = 'http://localhost:3000', file = 'qa/seo-baseline.json'] = process.argv.slice(2);
if (!['snapshot', 'compare'].includes(mode)) {
  console.error('usage: node scripts/seo-check.mjs snapshot|compare <base-url> [file]');
  process.exit(2);
}
const BASE = base.replace(/\/$/, '');
const CONCURRENCY = 8;

const decode = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&(amp|lt|gt|quot|apos|nbsp|rsquo|lsquo|rdquo|ldquo|ndash|mdash|hellip);/g, (_, e) =>
      ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…' })[e]);
const clean = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'))?.slice(2).find((v) => v !== undefined);
const meta = (head, key) => {
  for (const tag of head.match(/<meta\b[^>]*>/gi) || []) {
    if ((attr(tag, 'name') || attr(tag, 'property') || '').toLowerCase() === key) return decode(attr(tag, 'content') ?? '');
  }
  return null;
};
const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 12);

function signals(html) {
  const head = html.match(/<head\b[\s\S]*?<\/head>/i)?.[0] || '';
  const body = html.slice(head.length);
  const linkTag = (rel) => (head.match(/<link\b[^>]*>/gi) || []).find((t) => (attr(t, 'rel') || '').toLowerCase() === rel);
  const jsonld = [];
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = (n) => {
        if (Array.isArray(n)) return n.forEach(walk);
        if (n && typeof n === 'object') {
          if (n['@type']) jsonld.push([].concat(n['@type']).join('+'));
          (n['@graph'] || []).forEach(walk);
        }
      };
      walk(JSON.parse(m[1]));
    } catch {
      jsonld.push('INVALID');
    }
  }
  // visible text: no scripts, styles, svg, templates or hidden popups
  const text = clean(body.replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, ' '));
  const links = new Set();
  for (const m of body.matchAll(/<a\b[^>]*\shref=["']([^"'#]+)/gi)) {
    let h = decode(m[1]).replace(/^https?:\/\/(www\.)?imkatconstruction\.com/, '').replace(BASE, '');
    if (h.startsWith('/') && !h.startsWith('//')) links.add(h.split('?')[0]);
  }
  const imgs = body.match(/<img\b[^>]*>/gi) || [];
  return {
    title: clean(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || ''),
    description: meta(head, 'description'),
    robots: meta(head, 'robots'),
    canonical: linkTag('canonical') ? attr(linkTag('canonical'), 'href') : null,
    ogTitle: meta(head, 'og:title'),
    ogImage: meta(head, 'og:image'),
    lang: attr(html.match(/<html\b[^>]*>/i)?.[0] || '', 'lang') || null,
    h1: (body.match(/<h1\b[\s\S]*?<\/h1>/gi) || []).map(clean),
    h2: (body.match(/<h2\b[\s\S]*?<\/h2>/gi) || []).map(clean).filter(Boolean),
    jsonld: [...new Set(jsonld)].sort(),
    words: text.split(' ').filter(Boolean).length,
    textHash: hash(text),
    links: [...links].sort(),
    images: imgs.length,
    imagesNoAlt: imgs.filter((t) => attr(t, 'alt') === undefined).length,
  };
}

async function get(path) {
  const chain = [];
  let url = BASE + path;
  for (let hop = 0; hop < 6; hop++) {
    let res;
    for (let tryNo = 0; ; tryNo++) {
      try {
        res = await fetch(url, { redirect: 'manual', headers: { 'user-agent': 'imkat-seo-check' } });
        break;
      } catch (e) {
        if (tryNo === 2) return { status: 'ERR ' + e.cause?.code, chain };
        await new Promise((r) => setTimeout(r, 1000));
      }
    }
    if (res.status >= 300 && res.status < 400) {
      const to = new URL(res.headers.get('location'), url);
      chain.push(res.status);
      url = to.href;
      continue;
    }
    const final = url.replace(BASE, '').replace(/^https?:\/\/[^/]+/, '');
    return { status: res.status, chain, final, html: res.ok ? await res.text() : '' };
  }
  return { status: 'LOOP', chain };
}

async function pool(items, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (i < items.length) {
      const n = i++;
      out[n] = await fn(items[n], n);
    }
  }));
  return out;
}

async function collect() {
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  const sitemap = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const legacy = JSON.parse(readFileSync('qa/legacy-urls.json', 'utf8'));
  // every page the build prerendered (also the noindex ones that are not in the sitemap), when run next to a build
  const built = existsSync('.next/prerender-manifest.json')
    ? Object.keys(JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8')).routes).filter((r) => !/^\/(wp-|api\/|_)|\.(json|xml|txt)$/.test(r)).map((r) => (r.endsWith('/') ? r : r + '/'))
    : [];
  const pages = {};
  const redirects = {};
  const all = [...new Set([...sitemap, ...built, ...legacy])];
  let done = 0;
  await pool(all, async (path) => {
    const r = await get(path);
    if (++done % 200 === 0) console.error(`${done}/${all.length}`);
    if (r.chain.length) redirects[path] = { status: r.status, to: r.final ?? null, hops: r.chain };
    const key = r.final ?? path;
    if (!pages[key]) pages[key] = r.status === 200 ? { status: 200, inSitemap: false, ...signals(r.html) } : { status: r.status };
  });
  for (const p of sitemap) if (pages[p]) pages[p].inSitemap = true;
  const sort = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
  return { base: BASE, taken: new Date().toISOString(), sitemapCount: sitemap.length, pages: sort(pages), redirects: sort(redirects) };
}

// Titles that more than one indexable page uses, where those pages do not point their canonical at the same page:
// search engines see them as rival pages. Returns title -> its pages.
function sharedTitles(pages) {
  const byTitle = new Map();
  for (const [path, p] of Object.entries(pages)) {
    if (p.status !== 200 || !p.title || /noindex/i.test(p.robots || '')) continue;
    if (!byTitle.has(p.title)) byTitle.set(p.title, []);
    byTitle.get(p.title).push([path, p.canonical]);
  }
  return new Map([...byTitle].filter(([, list]) => new Set(list.map(([, c]) => c)).size > 1).map(([t, list]) => [t, list.map(([p]) => p)]));
}

function compare(before, after) {
  const crit = [];
  const warn = [];
  const add = (list, path, what) => list.push(`${path}  ${what}`);
  const short = (v) => JSON.stringify(v)?.slice(0, 140);
  for (const [path, b] of Object.entries(before.pages)) {
    const a = after.pages[path];
    if (!a) { add(crit, path, 'page no longer reached'); continue; }
    if (a.status !== b.status) { add(crit, path, `status ${b.status} -> ${a.status}`); continue; }
    if (b.status !== 200) continue;
    for (const k of ['title', 'canonical', 'robots', 'lang']) if (a[k] !== b[k]) add(crit, path, `${k}: ${short(b[k])} -> ${short(a[k])}`);
    if (JSON.stringify(a.h1) !== JSON.stringify(b.h1)) add(crit, path, `h1: ${short(b.h1)} -> ${short(a.h1)}`);
    const lostLd = b.jsonld.filter((t) => !a.jsonld.includes(t));
    if (lostLd.length) add(crit, path, `structured data lost: ${lostLd.join(', ')}`);
    if (a.jsonld.includes('INVALID') && !b.jsonld.includes('INVALID')) add(crit, path, 'structured data no longer valid JSON');
    if (b.inSitemap && !a.inSitemap) add(crit, path, 'dropped from sitemap');
    if (!b.inSitemap && a.inSitemap) add(warn, path, 'added to sitemap');
    if (b.words > 50 && a.words < b.words * 0.9) add(crit, path, `text shrank ${b.words} -> ${a.words} words`);
    for (const k of ['description', 'ogTitle', 'ogImage']) if (a[k] !== b[k]) add(warn, path, `${k}: ${short(b[k])} -> ${short(a[k])}`);
    if (JSON.stringify(a.h2) !== JSON.stringify(b.h2)) add(warn, path, `h2 changed (${b.h2.length} -> ${a.h2.length})`);
    if (a.textHash !== b.textHash) add(warn, path, `text changed (${b.words} -> ${a.words} words)`);
    const lost = b.links.filter((l) => !a.links.includes(l));
    if (lost.length) add(warn, path, `links removed: ${lost.slice(0, 5).join(' ')}${lost.length > 5 ? ` +${lost.length - 5}` : ''}`);
    if (a.imagesNoAlt > b.imagesNoAlt) add(warn, path, `images without alt ${b.imagesNoAlt} -> ${a.imagesNoAlt}`);
  }
  for (const [path, b] of Object.entries(before.redirects)) {
    const a = after.redirects[path];
    if (!a) {
      if (after.pages[path]?.status !== 200) add(crit, path, `redirect to ${b.to} gone`);
      else add(warn, path, `was a redirect to ${b.to}, now a page`);
    } else if (a.to !== b.to || a.status !== b.status) add(crit, path, `redirect ${b.to} (${b.status}) -> ${a.to} (${a.status})`);
    else if (a.hops.some((h) => h !== 308 && h !== 301)) add(warn, path, `temporary redirect ${a.hops}`);
  }
  for (const path of Object.keys(after.pages)) if (!before.pages[path]) add(warn, path, 'new page');
  const known = sharedTitles(before.pages);
  for (const [title, paths] of sharedTitles(after.pages)) {
    if (!known.has(title)) add(crit, paths[0], `title ${short(title)} also used by ${paths.slice(1).join(' ')}`);
  }
  return { crit, warn };
}

const result = await collect();
if (mode === 'snapshot') {
  writeFileSync(file, JSON.stringify(result, null, 1) + '\n');
  const pages = Object.values(result.pages);
  console.log(`${pages.length} pages (${result.sitemapCount} in sitemap), ${Object.keys(result.redirects).length} redirects -> ${file}`);
  const bad = Object.entries(result.pages).filter(([, p]) => p.status !== 200);
  if (bad.length) console.log('not 200:', bad.map(([k, p]) => `${k} ${p.status}`).join(', '));
  const shared = sharedTitles(result.pages);
  if (shared.size) console.log(`titles shared by indexable pages: ${shared.size}`, [...shared].map(([t, ps]) => `\n  ${t}: ${ps.join(' ')}`).join(''));
} else {
  const { crit, warn } = compare(JSON.parse(readFileSync(file, 'utf8')), result);
  writeFileSync('qa/seo-compare.txt', ['CRITICAL', ...crit, '', 'WARNING', ...warn].join('\n') + '\n');
  console.log(`${crit.length} critical, ${warn.length} warnings (full list: qa/seo-compare.txt)`);
  crit.slice(0, 40).forEach((l) => console.log('  CRIT ' + l));
  process.exit(crit.length ? 1 : 0);
}
