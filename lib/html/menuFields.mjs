// The texts and addresses of the header menu, the phone menu and the footer (content/settings/menus.json for the main
// site, menus-reno.json for Reno), read from the site's shell (content/wp/shell*.json) and put back into it. Only what
// is not what the shell shows is written, so unchanged files leave the HTML as it is. Without "@/" imports, so
// scripts/extract-menus.mjs reads the menus the same way as the site.
//
// The files. Each section is a list, in the order of the site; a group has its entries in "items". An item stands once in
// the file and in up to three places on the site: the header of most pages, the header of the home page and About Us
// ("homeHeader"), and the phone menu ("phone"). Where a place writes it differently today, the item has that place's
// own value: { "text": "About", "phone": { "text": "About Us" } }. For information only, not to be changed:
//   id           names the item, made from the text it has in the shell
//   only         "computer" or "phone": the item is not in the other menu
//   opensPopup   the item opens a pop-up, so it has no address
//   phone.place  its place in the phone menu, where the order there is another one
// Not in the files: phone numbers and the licence (content/settings/sites.json), logos, texts with formatting inside (the
// Instagram text and the line under the footer logo), and what the site never shows.
import { attribute, decode, text as escapeText, tidy } from './eventFields.mjs';

/** Where each place stands in a shell */
const PARTS = { header: ['parts', 'h959'], homeHeader: ['parts', 'h88'], phone: ['popups', '128'], footer: ['parts', 'f'] };
/** What can be edited, in the order of the file */
const FIELDS = ['text', 'tag', 'address', 'eyebrow', 'description', 'button'];
const SECTIONS = ['topStrip', 'menu', 'buttons', 'footerInstagram', 'footerMarquee', 'footerContact', 'footerColumns', 'footerBottom'];
const VARIANTS = ['homeHeader', 'phone'];

// --- reading HTML, with the position of every value ---
const TAG = /<!--[\s\S]*?-->|<(svg|style|script)\b[\s\S]*?<\/\1>|<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^"'>])*)>/g;
const VOID = new Set(['img', 'br', 'input', 'hr', 'meta', 'link', 'source']);
/** The elements of `html`; `start` and `end` are the limits of what is inside one, drawings and styles are left out */
function parse(html) {
  const root = { name: '', tag: '', at: 0, start: 0, end: html.length, after: html.length, children: [] };
  const open = [root];
  for (const m of html.matchAll(TAG)) {
    const [all, , close, name, rest] = m;
    const parent = open[open.length - 1];
    const after = m.index + all.length;
    if (close) {
      const i = open.findLastIndex((n) => n.name === name.toLowerCase());
      if (i > 0) for (const n of open.splice(i)) Object.assign(n, { end: m.index, after });
      continue;
    }
    const node = { name: (name ?? '').toLowerCase(), tag: name ? all : '', at: m.index, start: after, end: after, after, children: [] };
    parent.children.push(node);
    if (name && !VOID.has(node.name) && !rest.endsWith('/')) open.push(node);
  }
  return root;
}
const elements = (node) => node.children.filter((n) => n.name);
const all = (node, test) => node.children.flatMap((n) => [...(n.name && test(n) ? [n] : []), ...all(n, test)]);
const attr = (node, name) => {
  const m = node.tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`));
  const raw = m && (m[1] ?? m[2]);
  return m ? { s: node.at + m.index + m[0].length - 1 - raw.length, e: node.at + m.index + m[0].length - 1, v: decode(raw) } : undefined;
};
const has = (cls) => (node) => (attr(node, 'class')?.v ?? '').split(/\s+/).includes(cls);
const named = (name) => (node) => node.name === name;

/** The places of a value on one page part. Every value gets a number, the same in every copy of that part */
function reader(html, where) {
  const spots = [];
  const spot = (kind, s, e, v) => {
    spots.push({ n: spots.length, kind, s, e, v });
    return spots[spots.length - 1];
  };
  const stop = (why) => { throw new Error(`${where}: ${why}`); };
  const runs = (node, deep) => {
    const out = [];
    let from = node.start;
    for (const child of [...node.children, { at: node.end, after: node.end }]) {
      const part = html.slice(from, child.at);
      if (part.trim()) out.push([from + part.length - part.trimStart().length, from + part.trimEnd().length]);
      if (deep && child.name) out.push(...runs(child, true));
      from = child.after;
    }
    return out;
  };
  return {
    spots,
    stop,
    one: (list, what) => (list.length === 1 ? list[0] : stop(`${list.length} times ${what}, not once`)),
    /** The words of an element, which must be in one piece; `deep`: also inside its elements */
    text(node, deep = true) {
      const found = runs(node, deep);
      if (found.length !== 1) stop(`"${tidy(html.slice(node.start, node.end).replace(/<[^>]*>/g, ' ')).slice(0, 60)}" is not one piece of text`);
      const [s, e] = found[0];
      return spot('text', s, e, tidy(html.slice(s, e)));
    },
    /** What a link leads to: { address } or { opensPopup } */
    link(node) {
      const href = node && attr(node, 'href');
      if (!href) return {};
      return href.v.startsWith('#') ? { opensPopup: true } : { address: [spot('address', href.s, href.e, href.v)] };
    },
  };
}
const isPhone = (node) => /^tel:/.test(attr(node, 'href')?.v ?? '');

// Each reader gives { section: items }; an item has, for each value, the list of its places ("text": [spot, …])
function readHeader(html, where) {
  const r = reader(html, where);
  const root = r.one(all(parse(html), has('elementor-location-header')), 'a header');
  // the copies WordPress hid at every width stand before the strip and the bar (lib/data/header.ts)
  const [strip, bar] = elements(root).slice(-2);
  const shown = (n) => !['widescreen', 'desktop', 'tablet', 'mobile'].every((b) => has(`elementor-hidden-${b}`)(n));
  const topStrip = elements(strip).filter(shown).flatMap(elements).flatMap((w) => {
    const [a] = all(w, named('a'));
    if (!has('elementor-widget-icon')(w)) return [{ text: [r.text(w)], ...r.link(a) }];
    return a ? [r.link(a)] : [];
  });
  const field = (a, cls) => all(a, has(cls)).map((n) => r.text(n, false));
  const entry = (a) => {
    const hero = has('imk-mega__hero')(a);
    const out = { text: field(a, hero ? 'imk-mega__hero-title' : 'imk-mega__item-title'), ...r.link(a) };
    const more = {
      tag: all(a, named('em')).map((n) => r.text(n)),
      eyebrow: field(a, 'imk-mega__eyebrow'),
      description: field(a, hero ? 'imk-mega__hero-text' : 'imk-mega__item-text'),
      button: field(a, 'imk-mega__btn'),
    };
    return { ...out, ...Object.fromEntries(Object.entries(more).filter(([, v]) => v.length)) };
  };
  const menu = elements(r.one(all(bar, has('custom-nav')), 'a menu')).map((item) => {
    const label = r.one(all(item, has('nav-link')), 'a menu label');
    const words = elements(label)[0];
    const items = all(item, (n) => has('imk-mega__hero')(n) || has('imk-mega__item')(n)).map(entry);
    return { text: [r.text(words)], ...r.link(item.name === 'a' ? item : all(words, named('a'))[0]), ...(items.length && { items }) };
  });
  const buttons = elements(bar).filter(has('elementor-widget-button')).map((b) => ({ text: field(b, 'elementor-button-text'), ...r.link(all(b, named('a'))[0]) }));
  return { spots: r.spots, sections: { topStrip, menu, buttons } };
}

function readPhone(html, where) {
  const r = reader(html, where);
  const root = parse(html);
  const menu = elements(r.one(all(root, has('imk-menu__nav')), 'a phone menu')).map((item) =>
    item.name === 'a'
      ? { text: [r.text(item)], ...r.link(item) }
      : { text: [r.text(r.one(all(item, named('summary')), 'a group title'), false)], items: all(item, has('imk-menu__sub')).map((a) => ({ text: [r.text(a)], ...r.link(a) })) });
  const buttons = all(root, has('imk-menu__cta')).filter((a) => !isPhone(a)).map((a) => ({ text: [r.text(a)], ...r.link(a) }));
  return { spots: r.spots, sections: { menu, buttons } };
}

function readFooter(html, where) {
  const r = reader(html, where);
  const root = r.one(all(parse(html), has('elementor-location-footer')), 'a footer');
  const [instagram, marquee, links] = elements(root);
  const [intro] = elements(instagram);
  const [eyebrow, title, , button] = elements(intro);
  const heading = r.one(all(title, named('h2')), 'an Instagram title');
  // a title over two lines: one item a line
  const lines = [];
  let from = heading.start;
  for (const br of [...heading.children.filter(named('br')), { at: heading.end, after: heading.end }]) {
    lines.push({ ...heading, start: from, end: br.at, children: [] });
    from = br.after;
  }
  const footerInstagram = [
    { text: [r.text(eyebrow)] },
    ...lines.map((l) => ({ text: [r.text(l)] })),
    { text: all(button, has('elementor-button-text')).map((n) => r.text(n)), ...r.link(all(button, named('a'))[0]) },
  ];
  /** The same list drawn more than once (the moving strip, the footer menus): one item with all its places */
  const together = (copies) => {
    if (copies.some((c) => c.length !== copies[0].length)) r.stop('two copies of a list are not equally long');
    return copies[0].map((item, i) => Object.fromEntries(Object.entries(item).map(([k, v]) => [k, Array.isArray(v) ? copies.flatMap((c) => c[i][k] ?? r.stop('two copies of a list differ')) : v])));
  };
  const footerMarquee = together(all(marquee, has('marquee-group')).map((g) => elements(g).filter(named('span')).map((s) => ({ text: [r.text(s)] }))));
  // icon lines: the phone number and the licence are not edited here
  const iconLines = (box) => all(box, has('elementor-icon-list-item')).flatMap((li) => {
    const [a] = all(li, named('a'));
    return a && !isPhone(a) ? [{ text: all(a, has('elementor-icon-list-text')).map((n) => r.text(n)), ...r.link(a) }] : [];
  });
  const [area, bottom] = elements(links);
  const [brand, columns] = elements(area);
  const footerContact = iconLines(brand);
  const footerColumns = elements(columns).flatMap(elements).map((column) => {
    const lists = all(column, named('ul')).filter(has('elementor-nav-menu'));
    const items = lists.length ? together(lists.map((ul) => all(ul, named('a')).map((a) => ({ text: [r.text(a)], ...r.link(a) })))) : iconLines(column);
    return { text: all(column, named('h2')).map((n) => r.text(n)), items };
  });
  const footerBottom = elements(bottom).map((w) => ({ text: [r.text(w)], ...r.link(all(w, named('a'))[0]) }));
  return { spots: r.spots, sections: { footerInstagram, footerMarquee, footerContact, footerColumns, footerBottom } };
}
const READERS = { header: readHeader, homeHeader: readHeader, phone: readPhone, footer: readFooter };

// --- one item for all its places ---
const valueOf = (item, field) => item[field]?.[0].v;
const slug = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const nameOf = (item) => {
  const words = valueOf(item, 'text');
  return words === undefined ? slug(new URL(valueOf(item, 'address'), 'https://imkatconstruction.com').hostname.replace(/^www\.|\.com$/g, '')) : slug(words);
};

/** The items of the same list in several places, joined: by address, then by text */
function join(lists) {
  const out = [];
  for (const [place, items] of Object.entries(lists)) {
    const left = new Set(items);
    for (const key of [(i) => valueOf(i, 'address'), nameOf])
      for (const item of [...left]) {
        const mine = key(item);
        const same = mine && out.find((o) => !o.at[place] && Object.values(o.at).some((x) => key(x) === mine));
        if (same) { same.at[place] = item; left.delete(item); }
      }
    for (const item of left) out.push({ at: { [place]: item } });
    out.filter((o) => o.at[place]).forEach((o, i) => {
      const at = items.indexOf(o.at[place]);
      if (at !== i) o.place = { ...o.place, [place]: at + 1 };
    });
  }
  const ids = new Map();
  for (const o of out) {
    const id = nameOf(Object.values(o.at)[0]);
    ids.set(id, (ids.get(id) ?? 0) + 1);
    o.id = ids.get(id) > 1 ? `${id}-${ids.get(id)}` : id;
    const groups = Object.entries(o.at).filter(([, i]) => i.items);
    if (groups.length) o.items = join(Object.fromEntries(groups.map(([p, i]) => [p, i.items])));
  }
  return out;
}

function read(shell, prefix, where) {
  const docs = {};
  for (const [place, [kind, name]] of Object.entries(PARTS)) {
    const key = Object.keys(shell[kind]).find((k) => (place === 'footer' ? k.startsWith(`${prefix}f`) && !k.slice(prefix.length).includes(':') : k === `${prefix}${name}`));
    if (!key) throw new Error(`${where}: no ${place === 'phone' ? 'phone menu' : place}`);
    docs[place] = { kind, key, html: shell[kind][key], ...READERS[place](shell[kind][key], `${where} ${key}`) };
  }
  return docs;
}
const joined = (docs) =>
  Object.fromEntries(SECTIONS.map((s) => [s, join(Object.fromEntries(Object.entries(docs).filter(([, d]) => d.sections[s]).map(([p, d]) => [p, d.sections[s]])))]));

/** An item as it is written in the file */
function toData(o, section) {
  const places = Object.values(o.at);
  const base = (f) => places.map((i) => valueOf(i, f)).find((v) => v !== undefined);
  const out = { id: o.id };
  for (const f of FIELDS) if (base(f) !== undefined) out[f] = base(f);
  if (places.some((i) => i.opensPopup)) out.opensPopup = true;
  if (section === 'menu' && !o.at.phone) out.only = 'computer';
  if (section === 'menu' && !o.at.header && !o.at.homeHeader) out.only = 'phone';
  for (const p of VARIANTS) {
    const own = Object.fromEntries(FIELDS.filter((f) => o.at[p]?.[f] && valueOf(o.at[p], f) !== out[f]).map((f) => [f, valueOf(o.at[p], f)]));
    if (o.place?.[p]) own.place = o.place[p];
    if (Object.keys(own).length) out[p] = own;
  }
  if (o.items) out.items = o.items.map((i) => toData(i, section));
  return out;
}

/** The content of the data file: what the shell shows
 *  @param {{ parts: Record<string, string>, popups: Record<string, string> }} shell @param {string} prefix "" or "reno:" */
export function readMenus(shell, prefix, where) {
  return Object.fromEntries(Object.entries(joined(read(shell, prefix, where))).map(([s, items]) => [s, items.map((o) => toData(o, s))]));
}

// --- the edits of a file ---
/** Why this text cannot be on the site, or undefined */
function badText(v) {
  if (typeof v !== 'string' || !v.trim()) return 'the text is empty';
  if (/[<>]|&#?\w+;|\{\{|\[\/?[a-z][\w-]*[^\]]*\]/i.test(v)) return `the text has code in it: "${v}"`;
  if (/[\u0000-\u001f\u007f]/.test(v)) return `the text is not on one line: ${JSON.stringify(v)}`;
}
/** Why this address cannot be on the site, or undefined */
function badAddress(v) {
  const good = typeof v === 'string' && /^(?:\/(?!\/)|https:\/\/[^/]|tel:\+?\d|mailto:[^@]+@[^@]+$)/.test(v) && !/[\s"'<>\\`]/.test(v);
  if (!good) return `the address must start with "/", "https://", "tel:" or "mailto:" and have no spaces: ${JSON.stringify(v ?? '')}`;
}
const INFO = ['id', 'items', 'only', 'opensPopup', ...VARIANTS];

/** What a data file changes, for writeMenus(). Stops, naming the item, on a value that cannot be on the site and on a
 *  file whose items are not those of the shell.
 *  @returns {Record<string, { n: number, was: string, now: string }[]>} for each place */
export function menuEdits(shell, prefix, data, file) {
  const docs = read(shell, prefix, `${file}, the site's`);
  const edits = Object.fromEntries(Object.keys(docs).map((p) => [p, []]));
  const stop = (where, why) => { throw new Error(`${file}: ${where}: ${why}`); };
  const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);

  function list(items, have, section, where) {
    if (!Array.isArray(items) || items.some((i) => !isObject(i))) stop(where, 'must be a list of items');
    const ids = items.map((i) => i.id);
    for (const [i, id] of ids.entries()) {
      if (!have.some((o) => o.id === id)) stop(`${where} > ${id}`, 'this item has no place in the HTML of the site (a new item, or one that is no longer there; see scripts/extract-menus.mjs)');
      if (ids.indexOf(id) !== i) stop(`${where} > ${id}`, 'this item is in the list twice');
    }
    for (const o of have) if (!ids.includes(o.id)) stop(`${where} > ${o.id}`, 'this item is on the site but not in the file; items cannot be removed here');
    have.forEach((o, i) => { if (ids[i] !== o.id) stop(`${where} > ${ids[i]}`, 'this item is not in the order of the site; items cannot be moved here'); });
    items.forEach((item, i) => one(item, have[i], section, `${where} > ${item.id}`));
  }

  function one(item, o, section, where) {
    const shown = toData(o, section);
    const known = (v, places, at) => {
      for (const f of Object.keys(v)) {
        if (FIELDS.includes(f) ? places.some((p) => p?.[f]) : at === where ? INFO.includes(f) : f === 'place') continue;
        if (f === 'address') stop(at, shown.opensPopup ? 'this item opens a pop-up and cannot have an address' : 'this item is not a link today and cannot have an address');
        stop(at, `"${f}" has no place in the HTML of the site`);
      }
    };
    known(item, Object.values(o.at), where);
    for (const f of ['only', 'opensPopup']) if (item[f] !== shown[f]) stop(where, `"${f}" cannot be changed`);
    for (const p of VARIANTS) {
      if (item[p] !== undefined && (!isObject(item[p]) || !o.at[p])) stop(`${where} > ${p}`, 'has no place in the HTML of the site');
      known(item[p] ?? {}, [o.at[p]], `${where} > ${p}`);
      if (item[p]?.place !== shown[p]?.place) stop(`${where} > ${p}`, '"place" cannot be changed');
    }
    for (const [place, spots] of Object.entries(o.at))
      for (const f of FIELDS) {
        if (!spots[f]) continue;
        const own = VARIANTS.includes(place) && item[place] && f in item[place];
        const now = own ? item[place][f] : item[f];
        if (now === spots[f][0].v) continue;
        const bad = f === 'address' ? badAddress(now) : badText(now);
        if (bad) stop(`${where}${own ? ` > ${place}` : ''}${f === 'text' || f === 'address' ? '' : ` > ${f}`}`, bad);
        for (const s of spots[f]) edits[place].push({ n: s.n, was: s.v, now: f === 'address' ? now : now.trim() });
      }
    if (Boolean(item.items) !== Boolean(o.items)) stop(where, o.items ? 'its "items" are missing' : 'it is not a group and cannot have "items"');
    if (o.items) list(item.items, o.items, section, where);
  }

  if (!isObject(data)) stop('the file', 'must have the sections of the menus');
  for (const s of Object.keys(data)) if (!SECTIONS.includes(s)) stop(s, 'is not a section of the menus');
  for (const [s, have] of Object.entries(joined(docs))) list(data[s], have, s, s);
  return edits;
}

/** The shell with the edits written into it. A value is changed only where the shell shows what the edit replaces, so an
 *  office site (whose shell is the main one with its own phone and links) keeps the links to its own pages.
 *  @param {(html: string) => string} [localize] an office's phone number and links for the new value */
export function writeMenus(shell, prefix, edits, localize = (html) => html) {
  if (!Object.values(edits).some((e) => e.length)) return shell;
  const docs = read(shell, prefix, `the menus of ${prefix || 'the main site'}`);
  const out = { ...shell, parts: { ...shell.parts }, popups: { ...shell.popups } };
  for (const [place, { kind, key, html, spots }] of Object.entries(docs)) {
    let done = html;
    // from the end, so the positions before stay right
    for (const { spot, was, now } of edits[place].map((e) => ({ ...e, spot: spots[e.n] })).sort((a, b) => b.spot.s - a.spot.s)) {
      if (spot.v !== was) continue;
      const value = spot.kind === 'address' ? localize(`href="${attribute(now)}"`).slice(6, -1) : localize(escapeText(now));
      done = done.slice(0, spot.s) + value + done.slice(spot.e);
    }
    out[kind][key] = done;
  }
  return out;
}
