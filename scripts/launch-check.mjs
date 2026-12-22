#!/usr/bin/env node
// The page checks of docs/launch-check.md on a running build: every sitemap page opens; titles, descriptions, canonical,
// h1; structured data; share picture; image and link names; every internal link, image and file they use opens.
//   node scripts/launch-check.mjs http://localhost:4411 [report.json]
import { writeFileSync } from 'node:fs';
const BASE = process.argv[2]?.replace(/\/$/, '');
if (!BASE) { console.error('usage: node scripts/launch-check.mjs <base-url> [report.json]'); process.exit(1); }
const SITE = /^https?:\/\/(?:www\.)?imkatconstruction\.com(?=\/|$)/;
const decode = (s) => s.replace(/&amp;|&#038;|&#x26;/g, '&').replace(/&quot;|&#34;/g, '"').replace(/&#x27;|&#39;|&#8217;/g, "'").replace(/&nbsp;/g, ' ');
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i')); return m ? decode(m[1] ?? m[2]) : undefined; };
const pool = async (items, n, fn) => { const q = [...items]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); };
const found = {}; const add = (kind, what) => (found[kind] ??= []).push(what);

const map = await (await fetch(`${BASE}/sitemap.xml`)).text();
const pages = [...map.matchAll(/<loc>([^<]+)/g)].map((m) => decode(m[1]).replace(/^https?:\/\/[^/]+/, '') || '/');
const files = new Map(); const links = new Map(); const titles = new Map(); const descriptions = new Map(); const types = {}; let bytes = 0;
const use = (to, url, page) => { if (!to.has(url)) to.set(url, page); };
await pool(pages, 12, async (p) => {
  const r = await fetch(BASE + p, { redirect: 'manual' });
  if (r.status !== 200) return add('page does not open', `${p} ${r.status}`);
  const html = await r.text(); bytes = Math.max(bytes, html.length);
  const head = html.match(/<head\b[\s\S]*?<\/head>/i)[0]; const doc = html.replace(/<script\b(?![^>]*ld\+json)[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  const title = decode(head.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? '').trim();
  const metaOf = (k) => attr((head.match(/<meta\b[^>]*>/gi) ?? []).find((t) => (attr(t, 'name') ?? attr(t, 'property')) === k) ?? '', 'content');
  const canonical = attr((head.match(/<link\b[^>]*>/gi) ?? []).find((t) => attr(t, 'rel') === 'canonical') ?? '', 'href');
  if (!title) add('no title', p); if (!metaOf('description')) add('no description', p); if (!metaOf('og:image')) add('no share picture', p);
  else use(files, metaOf('og:image'), p);
  if (!canonical || !SITE.test(canonical)) add('canonical missing or on another host', `${p} ${canonical}`);
  else if (canonical.replace(SITE, '') !== p) add('canonical on another page', `${p} -> ${canonical.replace(SITE, '')}`);
  titles.set(title, [...(titles.get(title) ?? []), p]); descriptions.set(metaOf('description'), [...(descriptions.get(metaOf('description')) ?? []), p]);
  const h1 = (doc.match(/<h1\b/gi) ?? []).length; if (h1 !== 1) add('not one h1', `${p} ${h1}`);
  for (const [, json] of doc.matchAll(/<script\b[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { const walk = (n) => { if (Array.isArray(n)) n.forEach(walk); else if (n && typeof n === 'object') { if (n['@type']) for (const t of [n['@type']].flat()) types[t] = (types[t] ?? 0) + 1; if (n['@type'] === 'FAQPage' && (!n.mainEntity?.length || n.mainEntity.some((q) => !q.name || !q.acceptedAnswer?.text))) add('FAQ data incomplete', p); if (n['@type'] === 'Event' && (!n.name || !n.startDate || !n.location)) add('event data incomplete', p); (n['@graph'] ?? []).forEach(walk); } }; walk(JSON.parse(json)); } catch (e) { add('structured data not readable', `${p} ${e.message}`); }
  }
  if ((doc.match(/"@type":\s*"FAQPage"/g) ?? []).length > 1) add('FAQ data twice', p);
  if (/licen[sc]ed?[^.<]{0,40}\bnevada\b|\bnevada\b[^.<]{0,30}licen[sc]ed/i.test(doc.replace(/<[^>]+>/g, ' '))) add('names a Nevada licence', p);
  for (const t of doc.match(/<img\b[^>]*>/gi) ?? []) { if (attr(t, 'alt') === undefined && !/\salt(?=[\s/>])/.test(t)) add('image without alt', `${p} ${(attr(t, 'src') ?? '').slice(-50)}`); for (const u of [attr(t, 'src'), ...(attr(t, 'srcset') ?? '').split(/,\s+/).map((x) => x.trim().split(/\s/)[0])]) if (u && !u.startsWith('data:')) use(files, u, p); }
  for (const t of doc.match(/<(?:link|source|video|iframe)\b[^>]*>/gi) ?? []) { const u = attr(t, 'src') ?? (/rel="(?:stylesheet|icon|preload|apple-touch-icon)"/.test(t) ? attr(t, 'href') : undefined); if (u) use(files, u, p); }
  for (const [, u] of html.matchAll(/<script\b[^>]*\ssrc="([^"]+)"/g)) use(files, decode(u), p);
  for (const [, u] of doc.matchAll(/url\((?:&quot;|&#x27;|["'])?((?:https?:)?\/[^)"'&]+)/g)) use(files, decode(u), p);
  for (const [t, inner] of [...doc.matchAll(/(<a\b[^>]*>)([\s\S]*?)<\/a>/gi)].map((m) => [m[1], m[2]])) {
    const href = attr(t, 'href'); if (!href) continue;
    const named = attr(t, 'aria-label') || attr(t, 'title') || /aria-label="[^"]+"/.test(inner) || inner.replace(/<img\b[^>]*\salt="([^"]+)"[^>]*>/gi, '$1').replace(/<title>([^<]+)<\/title>/g, '$1').replace(/<[^>]+>/g, '').trim();
    if (!named) add('link without a name', `${p} ${href}`);
    if (/^(mailto|tel|sms|javascript):|^#/.test(href)) { if (/^tel:(?!\+?[\d-]{10,})/.test(href)) add('odd phone link', `${p} ${href}`); continue; }
    const u = href.replace(SITE, '') || '/'; use(links, u.startsWith('/') && !u.startsWith('//') ? u.split('#')[0] || p : u, p);
  }
  for (const [, t, inner] of doc.matchAll(/(<button\b[^>]*>)([\s\S]*?)<\/button>/gi)) if (!attr(t, 'aria-label') && !attr(t, 'title') && !inner.replace(/<[^>]+>/g, '').trim()) add('button without a name', p);
});
for (const [t, ps] of titles) if (ps.length > 1) add('title used twice', `${t}: ${ps.join(' ')}`);
for (const [t, ps] of descriptions) if (ps.length > 1) add('description used twice', `${String(t).slice(0, 60)}: ${ps.join(' ')}`);
const seen = async (url) => { const u = url.startsWith('/') && !url.startsWith('//') ? BASE + url : url.startsWith('//') ? `https:${url}` : url;
  for (const method of ['HEAD', 'GET']) try { const r = await fetch(u, { method, redirect: 'manual', signal: AbortSignal.timeout(20000), headers: method === 'GET' ? { Range: 'bytes=0-99' } : {} }); await r.body?.cancel(); if (r.status < 400 || method === 'GET') return [r.status, r.headers.get('location'), Number(r.headers.get('content-length') ?? 0)]; } catch (e) { if (method === 'GET') return [e.name, null, 0]; }
};
const internal = [...links].filter(([u]) => u.startsWith('/') && !u.startsWith('//')); const outside = [...links].filter(([u]) => !(u.startsWith('/') && !u.startsWith('//')));
await pool(internal, 24, async ([u, p]) => { const [s, to] = await seen(u); if (s >= 400 || typeof s === 'string') add('broken link', `${u} ${s} on ${p}`); else if (s >= 300) add('link goes through a redirect', `${u} -> ${to} on ${p}`); });
// a file under our own domain is on this site after the move: look for it here
const big = []; await pool([...files], 60, async ([u, p]) => { const [s, , size] = await seen(SITE.test(u) && !/\/wp-(?:content|includes)\//.test(u) ? u.replace(SITE, '') : u); if (!(s < 400)) add('broken file', `${u} ${s} on ${p}`); else if (size > 1.5e6) big.push([size, u, p]); });
await pool(outside, 40, async ([u, p]) => { const [s] = await seen(u); if (s === 404 || s === 410 || typeof s === 'string') add('outside link broken', `${u} ${s} on ${p}`); });
found['file over 1.5 MB'] = big.sort((a, b) => b[0] - a[0]).map(([s, u, p]) => `${(s / 1e6).toFixed(1)} MB ${u} on ${p}`);
console.log(`${pages.length} pages, ${internal.length} internal links, ${outside.length} outside links, ${files.size} files; largest page ${(bytes / 1e3).toFixed(0)} KB before compression`);
console.log('structured data:', JSON.stringify(types));
for (const [k, v] of Object.entries(found)) if (v.length) { console.log(`\n${k}: ${v.length}`); for (const x of v.slice(0, 6)) console.log('  ' + x.slice(0, 260)); }
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(found, null, 1));
