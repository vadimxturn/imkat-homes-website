#!/usr/bin/env node
// Writes the editable values of every event page copied from live into content/event-pages/<site>/<slug>.json. The CMS
// edits these files and the site draws the event pages from them (lib/data/eventPages.ts). The rest of what is an event's
// own on its page (photo sizes, second text, host, what the form sends) goes into content/event-layout/pages.json,
// written again on every run. What all events share is in content/event-layout/shared.json, edited by hand.
//
//   node scripts/extract-event-pages.mjs           add files for new event pages; existing files are not touched
//   node scripts/extract-event-pages.mjs --check   list the values that differ from the copy (edits made in the CMS)
//   node scripts/extract-event-pages.mjs --reset <path> ...   take the values of these pages from the copy again
//
// After copying an event page from live again (tools/recapture.py) run --check, then --reset for that page if the
// live text is the one to keep. It stops on a page whose values it cannot read and write back exactly, and on a page that
// is unlike the others of its site outside those values: then live changed the event layout, so check it there, change
// components/sections/event/ or shared.json, and put the new number in STRUCTURE below.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { decode, eventChanges, inside, introSpot, photoTag, readEvent, tidy, twinsDiffer, writeEvent } from '../lib/html/eventFields.mjs';

const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const EVENT = /^(\/reno)?\/events\/([a-z0-9-]+)\/$/;
const [mode, ...only] = process.argv.slice(2);

const pages = [];
for (const list of ['content/wp/pages.json', 'content/wp/pages-reno.json'])
  for (const [path, { id }] of Object.entries(json(list))) if (EVENT.test(path)) pages.push({ path, file: `content/wp/html/${id}.html` });
for (const [path, { file }] of Object.entries(json('content/extra/pages.json'))) if (EVENT.test(path)) pages.push({ path, file: `content/extra/${file}` });
// the client's own design (content/client-design.json, CLAUDE.md): not the live layout. Their values are read and
// written the same way (eventFields.mjs knows his markup); the rest of what is an event's own goes into
// content/event-layout/client.json ("pages"), and components/sections/event-client/ draws the page
const client = new Set(Object.keys(json('content/client-design.json').pages));

// --- the rest of the page ---
/** Everything the event pages of a site have in common, as a number (see the top of this file) */
const STRUCTURE = { main: 'd7ad6ea6aab8', reno: 'cfe8b0a23f31' };
const LAYOUT = 'content/event-layout/pages.json';
const layout = json(LAYOUT);
const CLIENT_LAYOUT = 'content/event-layout/client.json';
const clientLayout = json(CLIENT_LAYOUT);
const CLIENT_STRUCTURE = { main: '9f62a3709bd4', reno: '3dacb5c1538e' };
const PHOTO = ['src', 'alt', 'width', 'height', 'class', 'srcset', 'sizes', 'decoding', 'loading', 'title', 'fetchpriority'];
const attributes = (tag) => Object.fromEntries([...tag.replace(/^<\w+/, '').matchAll(/\s([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, decode(v)]));
function photoData(tag, stop) {
  const a = attributes(tag);
  const unknown = Object.keys(a).filter((k) => !PHOTO.includes(k));
  if (unknown.length) stop(`photo with unknown attributes: ${unknown}`);
  return Object.fromEntries(PHOTO.filter((k) => k in a).map((k) => [k === 'class' ? 'className' : k, /^(width|height)$/.test(k) ? Number(a[k]) : a[k]]));
}
const within = (html, id) => { const r = inside(html, id); return r && html.slice(...r).trim(); };

/** The page without what is the event's own, as a number */
function structure(html) {
  let out = html.replace(/<!--[\s\S]*?-->/g, '').replace(/ data-wpr-lazyrender(="[^"]*")?/g, '').replace(/(elementor-location-single post-)\d+/, '$1');
  // widgets only some events have
  for (const id of ['62789c8', 'b9c851e', '249c4e3', '0c5a360', 'aceac61', '12be344', '8272efc']) {
    const r = inside(out, id);
    if (r) out = out.slice(0, out.lastIndexOf('<', out.indexOf(`data-id="${id}"`))) + out.slice(out.indexOf('>', r[1]) + 1);
  }
  for (const id of ['2b6ca6f', '98dcb45']) out = out.replace(within(out, id), '');
  for (const id of ['b537550', '0933c43', '50cb236', '61d7e85', '78f88ec', '697414f', 'fb2ed63', '903bd76']) {
    const r = inside(out, id);
    out = out.slice(0, r[0]) + out.slice(...r).replace(/(<span\s*>)[\s\S]*?(<\/span>)/, '$1$2') + out.slice(r[1]);
  }
  out = out.replace(/<input\b[^>]*\bname="(?:referer_title|queried_id|form_fields\[(?:posttitle|event_id)\])"[^>]*>/g, (tag) => tag.replace(/\svalue="[^"]*"/, ''));
  return createHash('sha1').update(out.replace(/\s+/g, ' ').replace(/ ?(<[^>]*>) ?/g, '$1').trim()).digest('hex').slice(0, 12);
}

/** What is the event's own besides the values edited in the CMS */
function rest(html, fields, stop) {
  const field = (name) => {
    const all = [...html.matchAll(/<input\b[^>]*>/g)].map(([tag]) => attributes(tag)).filter((a) => a.name === name).map((a) => a.value ?? '');
    if (all.length !== 2 || all[0] !== all[1]) stop(`the two forms differ in ${name}`);
    return all[0];
  };
  const postId = html.match(/elementor-location-single post-(\d+) event type-event status-publish has-post-thumbnail hentry"/)?.[1];
  if (!postId || field('queried_id') !== postId || field('form_fields[event_id]') !== postId) stop('its post number is not the one the form sends');
  // the title part follows the title when the CMS changes it
  const withTitle = (v) => (v.startsWith(fields.title) ? `{title}${v.slice(fields.title.length)}` : v);
  const pageTitle = withTitle(field('referer_title'));
  const formTitle = withTitle(field('form_fields[posttitle]'));
  const learn = within(html, 'b9c851e');
  const introIn = introSpot(html) && inside(html, '62789c8') ? 'text' : 'learn';
  const out = { postId: Number(postId), pageTitle, ...(formTitle !== '{title}' && { formTitle }) };
  if (introIn === 'learn') out.introIn = 'learn';
  else if (learn) out.learnHtml = learn;
  const person = within(html, '0c5a360');
  if (person) {
    const one = (id, tag) => tidy(within(html, id).match(new RegExp(`^<${tag} class="elementor-heading-title elementor-size-default">([^<]*)</${tag}>$`))?.[1] ?? stop(`the host's ${tag} is not plain text`));
    const a = attributes(person.match(/^<a\b[^>]*>/)?.[0] ?? '');
    const host = {
      name: one('aceac61', 'h4'),
      role: one('12be344', 'h5'),
      bio: within(html, '8272efc').replace(/\s+/g, ' '),
      photo: { photo: photoData(person.match(/<img\b[^>]*>/)[0], stop), ...(a.href && { link: { href: a.href, title: a['data-elementor-lightbox-title'], actionHash: a['data-e-action-hash'] } }) },
    };
    const key = host.name.toLowerCase().replace(/[^a-z]+/g, '-');
    if (layout.hosts[key] && JSON.stringify(layout.hosts[key]) !== JSON.stringify(host)) stop(`the host ${host.name} is not the same as in ${LAYOUT}`);
    layout.hosts[key] = host;
    out.host = key;
  }
  out.photo = photoData(html.slice(...photoTag(html)), stop);
  return out;
}

// --- the client's design ---
const LEARN = /<h2 class="imk-ev__h2">What you’ll learn<\/h2>\s*<ul class="imk-ev__learn">([\s\S]*?)<\/ul>/;
/** The page without what is the event's own: its values, its list, the map and the cards of the projects */
function clientStructure(html) {
  let out = html.replace(/<!--[\s\S]*?-->/g, '').replace(/ data-(?:wpr-lazyrender|rocket-location-hash)="[^"]*"/g, '').replace(/(elementor-location-single post-)\d+/, '$1');
  const cut = (id) => { const r = inside(out, id); if (r) out = out.slice(0, r[0]) + out.slice(r[1]); };
  for (const id of ['2b6ca6f', '98dcb45', '62789c8', 'fb2ed63', '903bd76', '50cb236', '61d7e85', '78f88ec', '697414f', 'b537550', '0933c43']) cut(id);
  out = out
    .replace(/<div class="imk-ev__block">\s*<h2 class="imk-ev__h2">What you’ll learn[\s\S]*?<\/ul>\s*<\/div>/, '')
    .replace(/<div class="imk-ev__block">\s*<h2 class="imk-ev__h2">Meet your host[\s\S]*?<\/p>\s*(?:<\/div>\s*){3}/, '')
    .replace(/<div class="imk-ev__block">\s*<h2 class="imk-ev__h2">Where it is[\s\S]*?<\/iframe>\s*(?:<\/div>\s*){4}/, '')
    .replace(/<div class="projects-wrapper">[\s\S]*?(?=<div class="projects-mobile-grid-container")/, '')
    .replace(/<input\b[^>]*\bname="(?:referer_title|queried_id|form_fields\[(?:posttitle|event_id)\])"[^>]*>/g, (tag) => tag.replace(/\svalue="[^"]*"/, ''));
  return createHash('sha1').update(out.replace(/\s+/g, ' ').replace(/ ?(<[^>]*>) ?/g, '$1').trim()).digest('hex').slice(0, 12);
}
function clientRest(html, fields, stop) {
  const field = (name) => attributes([...html.matchAll(/<input\b[^>]*>/g)].map(([tag]) => tag).find((tag) => tag.includes(`name="${name}"`)) ?? stop(`its form has no ${name}`)).value ?? '';
  const postId = html.match(/elementor-location-single post-(\d+) event type-event status-publish has-post-thumbnail hentry"/)?.[1];
  if (!postId || field('queried_id') !== postId || field('form_fields[event_id]') !== postId) stop('its post number is not the one the form sends');
  const withTitle = (v) => (v.startsWith(fields.title) ? `{title}${v.slice(fields.title.length)}` : v);
  const [pageTitle, formTitle] = [withTitle(field('referer_title')), withTitle(field('form_fields[posttitle]'))];
  const learn = html.match(LEARN)?.[1];
  const items = learn && [...learn.matchAll(/<li><svg\b[^>]*>[\s\S]*?<\/svg><span>([\s\S]*?)<\/span><\/li>/g)].map((m) => m[1].trim());
  if (learn && items.length !== learn.split('<li>').length - 1) stop('a point of its list is not read');
  if (!inside(html, '62789c8')) stop('its text is in another place');
  // the host's name, role, text and photo are those of LAYOUT ("hosts")
  const host = html.match(/<div class="imk-ev__host"><img alt="([^"]*)"/)?.[1].toLowerCase().replace(/[^a-z]+/g, '-');
  if (host && !layout.hosts[host]) stop(`its host is not in ${LAYOUT}`);
  const first = html.match(/<div class="project-item">[\s\S]*?<a href="([^"]+)"/)?.[1];
  const own = clientLayout.projectCards[0].href;
  return {
    postId: Number(postId), pageTitle, ...(formTitle !== '{title}' && { formTitle }), ...(items && { learn: items }), ...(host && { host }),
    // the project cards of the live layout (shared.json) instead of the client's three
    ...(!first.startsWith('/reno/') && first !== own && { sharedProjects: true }),
    photo: photoData(html.slice(...photoTag(html)), stop),
  };
}

let added = 0;
let edited = 0;
for (const { path, file } of pages) {
  const [, reno, slug] = path.match(EVENT);
  const html = readFileSync(file, 'utf8');
  const fields = readEvent(html);
  const stop = (why) => { console.error(`${path} (${file}): ${why}`); process.exit(1); };
  if (!fields) stop(client.has(path) ? "not an event page of the client's design" : 'not an event page of the live layout');
  if (twinsDiffer(html).length) stop(`computer and phone layout differ: ${twinsDiffer(html)}`);
  // proof that each value can be changed and changed back without touching anything else
  const other = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, k === 'photo' ? { ...v, alt: `${v.alt} x` } : v && `${v} x`]));
  const there = readEvent(writeEvent(html, other));
  if (eventChanges(there, other).length) stop(`cannot write ${eventChanges(there, other)}`);
  if (eventChanges(readEvent(writeEvent(writeEvent(html, other), fields)), fields).length) stop('does not come back the same');

  const site = reno ? 'reno' : 'main';
  if (!client.has(path)) {
    if (structure(html) !== STRUCTURE[site]) stop(`its layout is not the one the components draw (structure ${structure(html)})`);
    layout.pages[path] = rest(html, fields, stop);
  } else {
    if (clientStructure(html) !== CLIENT_STRUCTURE[site]) stop(`its layout is not the one the components draw (structure ${clientStructure(html)})`);
    clientLayout.pages[path] = clientRest(html, fields, stop);
  }

  const out = `content/event-pages/${site}/${slug}.json`;
  if (existsSync(out) && !only.includes(path)) {
    const changed = eventChanges(fields, json(out));
    if (changed.length) { edited++; console.log(`${path} differs from the copy: ${changed.join(', ')}`); }
    continue;
  }
  if (mode === '--check') { console.log(`${path} has no data file yet`); continue; }
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify({ path, file, ...fields }, null, 2) + '\n');
  added++;
}
layout.pages = Object.fromEntries(Object.entries(layout.pages).sort(([a], [b]) => (a < b ? -1 : 1)));
clientLayout.pages = Object.fromEntries(Object.entries(clientLayout.pages).sort(([a], [b]) => (a < b ? -1 : 1)));
if (mode !== '--check') {
  writeFileSync(LAYOUT, JSON.stringify(layout, null, 1) + '\n');
  writeFileSync(CLIENT_LAYOUT, JSON.stringify(clientLayout, null, 1) + '\n');
}
console.log(`${pages.length} event pages: ${added} files written, ${edited} edited since the copy`);
