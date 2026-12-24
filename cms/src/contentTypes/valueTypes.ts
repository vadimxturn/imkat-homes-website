// The editors of CMS12: city ad pages, model plans, interior packages, shared questions and the Google reviews. Each kind
// describes how its values are read from the website's files and written back; publishing, clashes with a newer value,
// import and the checks are the same for all of them (collections/publishValues.ts, scripts/).
// A value nobody changed leaves its file byte for byte as it was.
import type { ContentStore } from '../cityPages/store';
import { isPhotoUrl, tagsProblem } from './newEntry';
import { plain, textProblem } from './sitePages';

export type Obj = Record<string, any>;
export type ValueSlug = 'landing-pages' | 'model-pages' | 'package-pages' | 'faq-sets' | 'google-reviews';

export interface ValueType {
  slug: ValueSlug;
  /** The values an editor can change, with the names used in messages */
  labels: Record<string, string>;
  /** Every entry on the website: what tells it apart (its `key`), and the fields nobody edits */
  entries(store: ContentStore): Promise<Obj[]>;
  /** The files an entry is drawn from; the ones it is written to come first */
  files(doc: Obj): string[];
  /** The entry's values as its files have them, or null when it is no longer there */
  read(texts: string[], doc: Obj): Obj | null;
  /** The files with these values */
  write(texts: string[], doc: Obj, values: Obj): string[];
  /** Why the values cannot go on the website, or null. `was`: what the website has now */
  problem(values: Obj, doc: Obj, was: Obj): string | null;
}

const file = async (store: ContentStore, name: string) => {
  const f = await store.read(name);
  if (!f) throw new Error(`Missing ${name}`);
  return f.text;
};
/** The file again with the same spacing */
const stringify = (value: unknown, like: string, indent: number) => JSON.stringify(value, null, indent) + (like.endsWith('\n') ? '\n' : '');
/** A row as text for comparing: the database gives its keys in another order */
const rowText = (row: Obj) => JSON.stringify(Object.entries(row).sort(([a], [b]) => (a < b ? -1 : 1)));
const sameRows = (a: Obj[], b: Obj[]) => a.length === b.length && a.every((r, i) => rowText(r) === rowText(b[i]!));
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : v === null || v === undefined ? '' : String(v));

/** Values without what the database adds (row ids, uploads) and with '' for an empty field, as `read` gives them */
export function cleanValues(type: ValueType, doc: Obj): Obj {
  const clean = (v: any): any => {
    if (Array.isArray(v)) return v.map((row) => Object.fromEntries(Object.entries(row as Obj).filter(([k]) => k !== 'id' && !/media$/i.test(k)).map(([k, x]) => [k, clean(x)])));
    return typeof v === 'number' ? v : str(v);
  };
  return Object.fromEntries(Object.keys(type.labels).map((k) => [k, clean(doc[k])]));
}

/** The first problem among changed texts: empty, code, a Nevada licence */
function textsWrong(type: ValueType, values: Obj, was: Obj, keys: string[], path: string): string | null {
  for (const k of keys) {
    if (values[k] === was[k]) continue;
    const why = textProblem(values[k], '', 'text', path);
    if (why) return `${type.labels[k]} ${why}.`;
  }
  return null;
}
const SITE_WIDE = '/reno/'; // checked as a Reno text too: IMKAT has no Nevada licence, and these show on Reno pages
const photoWrong = (label: string, url: string, was: string) => (url === was || isPhotoUrl(url) ? null : `${label} needs an upload or an address starting with https://`);
/** A changed text with tags: safe, and every tag closed. Tags the text already had may stay. */
function richWrong(label: string, html: string, was: string, path: string): string | null {
  if (html === was) return null;
  const why = textProblem(html, was, 'rich', path) ?? tagsProblem(html, [...was.matchAll(/<([a-z][a-z0-9]*)/gi)].map((m) => m[1]!.toLowerCase()));
  return why ? `${label} ${why}.` : null;
}
const first = (...checks: (string | null)[]) => checks.find(Boolean) ?? null;

// ---- the city ad pages: one list, content/landing/city-pages.json (lib/data/landings.ts)

const LANDING_FILE = 'content/landing/city-pages.json';
const LINES = ['team', 'family', 'localTeam', 'projectsText', 'areasTitle', 'areasText'] as const;
export const landingPages: ValueType = {
  slug: 'landing-pages',
  labels: {
    city: 'City', title: 'Search title', description: 'Search description', mapUrl: 'Map photo', mapAlt: 'Map description', areas: 'Areas',
    team: 'Team line', family: 'Family line', localTeam: 'Local team line', projectsText: 'Projects text', areasTitle: 'Areas heading', areasText: 'Areas text',
  },
  entries: async (store) => (JSON.parse(await file(store, LANDING_FILE)) as Obj[]).map((e) => ({ key: e.path, path: e.path })),
  files: () => [LANDING_FILE],
  read([text], doc) {
    const e = (JSON.parse(text!) as Obj[]).find((x) => x.path === doc.path);
    return e
      ? {
          city: e.city, title: e.title, description: e.description, mapUrl: e.mapImage.src, mapAlt: e.mapImage.alt,
          areas: (e.areas as Obj[]).map((a) => ({ name: a.name })), ...Object.fromEntries(LINES.map((l) => [l, e.lines[l] ?? ''])),
        }
      : null;
  },
  write([text], doc, v) {
    const list = JSON.parse(text!) as Obj[];
    const e = list.find((x) => x.path === doc.path)!;
    Object.assign(e, { city: v.city, title: v.title, description: v.description });
    if (e.mapImage.src !== v.mapUrl) {
      delete e.mapImage.srcset; // the smaller copies are of the old photo
      e.mapImage.src = v.mapUrl;
    }
    e.mapImage.alt = v.mapAlt;
    (e.areas as Obj[]).forEach((a, i) => { a.name = v.areas[i].name; });
    // an empty line is left out: the page shows the text all cities share
    for (const l of LINES) if (v[l]) e.lines[l] = v[l]; else delete e.lines[l];
    return [stringify(list, text!, 2)];
  },
  problem(v, doc, was) {
    if (v.areas.length !== was.areas.length) return `The page has places for exactly ${was.areas.length} areas: change a name instead of adding or removing one.`;
    if (v.areas.some((a: Obj) => !a.name || /[<>]/.test(a.name))) return 'Areas: every area needs a name, without the signs < and >.';
    return first(
      textsWrong(landingPages, v, was, ['city', 'title', 'description', 'mapAlt', ...LINES.filter((l) => v[l])], doc.path),
      photoWrong('Map photo', v.mapUrl, was.mapUrl),
    );
  },
};

// ---- the model plans: content/model-pages/<main|reno>/<slug>.json (lib/data/modelEdits.ts)

const MODELS_DIR = 'content/model-pages';
const FACTS = { area: 'Size', bedrooms: 'Bedrooms', bathrooms: 'Bathrooms', closets: 'Closets' };
/** "2" -> "2 Bedroom" and "1185" -> "1,185 sq", as the pages and cards write them */
const FACT: Record<string, (v: string) => string> = {
  area: (v) => { const n = v.replace(/,/g, '').match(/^(\d{3,4})(?:\s*(?:sq\.?(?:\s*ft\.?)?|sqft))?$/i); return n ? `${Number(n[1]).toLocaleString('en-US')} sq` : v; },
  ...Object.fromEntries([['bedrooms', 'Bedroom'], ['bathrooms', 'Bathroom'], ['closets', 'Closet']].map(([k, word]) => [k!, (v: string) => v.replace(new RegExp(`^(\\d(?:\\.5)?)(?:\\s*${word}s?)?$`, 'i'), `$1 ${word}`)])),
};
const FACT_OK: Record<string, [RegExp, string]> = {
  area: [/^[\d,]{3,5} sq$/, 'write the square feet, such as 750'], bedrooms: [/^[1-9] Bedroom$/, 'write a number, such as 2'],
  bathrooms: [/^[1-9](\.5)? Bathroom$/, 'write a number, such as 1 or 1.5'], closets: [/^\d Closet$/, 'write a number, such as 2'],
};
const MODEL_TEXTS = ['name', 'area', 'bedrooms', 'bathrooms', 'closets', 'designerUrl', 'introHtml', 'heroPhoto'];
export const modelPages: ValueType = {
  slug: 'model-pages',
  labels: { name: 'Name', ...FACTS, designerUrl: '3D design tool link', introHtml: 'Floor plan overview', heroPhoto: 'Main photo', planUrl: 'Floor plan', planAlt: 'Floor plan description', styles: 'Styles' },
  async entries(store) {
    const out: Obj[] = [];
    for (const site of ['main', 'reno'])
      for (const f of (await store.list(`${MODELS_DIR}/${site}`)).filter((x) => x.endsWith('.json'))) out.push({ key: `${site}:${f.split('/').pop()!.replace('.json', '')}`, path: JSON.parse(await file(store, f)).path });
    return out;
  },
  files: (doc) => [`${MODELS_DIR}/${String(doc.key).replace(':', '/')}.json`],
  read([text]) {
    const e = JSON.parse(text!) as Obj;
    return { ...Object.fromEntries(MODEL_TEXTS.map((k) => [k, e[k]])), planUrl: e.floorPlan.url, planAlt: e.floorPlan.alt, styles: (e.styles as Obj[]).map((s) => ({ name: s.name, url: s.url })) };
  },
  write([text], _doc, v) {
    const e = JSON.parse(text!) as Obj;
    for (const k of MODEL_TEXTS) e[k] = FACT[k] ? FACT[k](v[k]) : v[k];
    e.floorPlan = { url: v.planUrl, alt: v.planAlt };
    e.styles = (v.styles as Obj[]).map((s) => ({ name: s.name, url: s.url }));
    return [stringify(e, text!, 2)];
  },
  problem(v, doc, was) {
    for (const [k, label] of Object.entries(FACTS)) if (v[k] !== was[k] && !FACT_OK[k]![0].test(FACT[k]!(v[k]))) return `${label}: ${FACT_OK[k]![1]}.`;
    if (!v.styles.length) return 'Styles: the page needs at least one.';
    const names = (v.styles as Obj[]).map((s) => s.name);
    if (names.some((n) => !n || /[<>"]/.test(n)) || new Set(names).size !== names.length) return 'Styles: every style needs its own name.';
    const photos = new Set((was.styles as Obj[]).map((s) => s.url));
    const bad = (v.styles as Obj[]).find((s) => !photos.has(s.url) && !isPhotoUrl(s.url));
    if (bad) return `Styles: ${bad.name} needs an upload or a photo address starting with https://`;
    if (v.designerUrl !== was.designerUrl && !/^https:\/\/contradovip\.com\/[^\s"<>]+$/.test(v.designerUrl)) return '3D design tool link must start with https://contradovip.com/';
    return first(
      textsWrong(modelPages, v, was, ['name', ...(v.planAlt ? ['planAlt'] : [])], doc.path),
      richWrong('Floor plan overview', v.introHtml, was.introHtml, doc.path),
      photoWrong('Main photo', v.heroPhoto, was.heroPhoto),
      photoWrong('Floor plan', v.planUrl, was.planUrl),
    );
  },
};

// ---- the interior packages: the pages show content/extra/packages.json; their search title, description and share picture
// come from content/package-pages.json, which also holds the texts for the live layout. Main and Reno pages share all but
// the opening text and the search fields, so one entry is both pages.

const PACKAGES_FILE = 'content/extra/packages.json';
const PACKAGE_PAGES = 'content/package-pages.json';
const packagePaths = (doc: Obj) => [`/packages/package-${doc.key}/`, `/reno/packages/package-${doc.key}/`] as const;
export const packagePages: ValueType = {
  slug: 'package-pages',
  labels: {
    name: 'Name', photo: 'Main photo', summary: 'Short list of finishes', overview: 'Opening text', renoOverview: 'Opening text on the Reno page', finishes: 'Finishes',
    title: 'Search title', description: 'Search description', renoTitle: 'Search title (Reno)', renoDescription: 'Search description (Reno)', shareImage: 'Share picture',
  },
  entries: async (store) =>
    Object.entries(JSON.parse(await file(store, PACKAGES_FILE)) as Obj).filter(([p]) => !p.startsWith('/reno/')).map(([path, e]) => ({ key: String(e.n), path })),
  files: () => [PACKAGES_FILE, PACKAGE_PAGES],
  read([shown, search], doc) {
    const [main, reno] = packagePaths(doc);
    const e = JSON.parse(shown!) as Obj;
    const s = (JSON.parse(search!) as Obj).pages;
    if (!e[main] || !e[reno] || !s[main] || !s[reno]) return null;
    return {
      name: e[main].name, photo: e[main].photo, summary: e[main].summary, overview: e[main].overview, renoOverview: e[reno].overview,
      finishes: (e[main].sections as Obj[]).map((x) => ({ title: x.title, items: (x.items as Obj[]).map((i) => ({ label: i.label, value: i.value, images: (i.images as string[]).map((url) => ({ url })) })) })),
      title: s[main].title, description: s[main].description, renoTitle: s[reno].title, renoDescription: s[reno].description, shareImage: s[main].shareImage,
    };
  },
  write([shown, search], doc, v) {
    const e = JSON.parse(shown!) as Obj;
    const s = JSON.parse(search!) as Obj;
    packagePaths(doc).forEach((path, i) => {
      const own = i ? { overview: v.renoOverview, title: v.renoTitle, description: v.renoDescription } : { overview: v.overview, title: v.title, description: v.description };
      const sections = (v.finishes as Obj[]).map((x) => ({ title: x.title, items: (x.items as Obj[]).map((it) => ({ label: it.label, value: it.value, images: (it.images as Obj[]).map((p) => p.url) })) }));
      Object.assign(e[path], { name: v.name, photo: v.photo, summary: v.summary, ...own, sections });
      Object.assign(s.pages[path], { name: v.name, shareImage: v.shareImage, ...own });
    });
    return [stringify(e, shown!, 1), stringify(s, search!, 1)];
  },
  problem(v, _doc, was) {
    if (v.finishes.length !== was.finishes.length) return `The page has exactly ${was.finishes.length} groups of finishes: change one instead of adding or removing it.`;
    for (const g of v.finishes as Obj[]) {
      if (!g.title || /[<>]/.test(g.title)) return 'Finishes: every group needs a heading.';
      if (!g.items.length) return `${g.title}: at least one finish is needed.`;
      for (const i of g.items as Obj[]) {
        for (const t of [i.label, i.value]) { const why = textProblem(t, '', 'text', SITE_WIDE); if (why) return `${g.title}: ${i.label || 'a finish'} ${why}.`; }
        if (!i.images.length || i.images.some((p: Obj) => !isPhotoUrl(p.url))) return `${g.title}: ${i.label} needs a photo, uploaded or with an address starting with https://`;
      }
    }
    return first(
      textsWrong(packagePages, v, was, ['name', 'summary', 'overview', 'renoOverview', 'title', 'description', 'renoTitle', 'renoDescription'], SITE_WIDE),
      photoWrong('Main photo', v.photo, was.photo),
      photoWrong('Share picture', v.shareImage, was.shareImage),
    );
  },
};

// ---- the shared questions: content/faq/<name>.json (lib/data/faq.ts). A set that builds on another has only its own answers.

const FAQ_DIR = 'content/faq';
const HEAD = { title: 'Heading', text: 'Text under the heading', contact: 'Line above the button', button: 'Button' } as const;
/** Where each set is shown (docs/cms.md, "Shared questions"). City, blog and office pages have their own copies. */
export const FAQ_SETS: Record<string, { name: string; usedOn: string }> = {
  common: { name: 'Common ADU questions', usedOn: 'Every project page (main site and Reno), every model page and every event page of the main site. “Interior package questions” and “Reno event questions” build on this set: a change here changes them too, except for the answers they have themselves.' },
  reno: { name: 'Reno questions', usedOn: 'Every model page of the Reno site.' },
  packages: { name: 'Interior package questions', usedOn: 'No page shows this set now: the package pages have your own design, with the questions of the Interior page.' },
  'events-reno': { name: 'Reno event questions', usedOn: 'Every event page of the Reno site.' },
};
const oneParagraph = (html: string) => (/^<p>[^<]*<\/p>$/.test(html) ? html.slice(3, -4) : html);
const headIn = (k: string, v: string) => (k === 'title' ? v.replace(/<br\s*\/?>/g, '\n') : oneParagraph(v));
const headOut = (k: string, v: string) => (k === 'title' ? v.replace(/\s*\n\s*/g, '<br/>') : k === 'button' || /^</.test(v) ? v : `<p>${v}</p>`);
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
/** Only the words: no tags, entities decoded, no white space, no {site} */
const bare = (html: string) =>
  html
    .replaceAll('{site}', '')
    .replace(/<[^>]+>/g, '')
    .replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) => (name ? (ENTITIES[name] ?? all) : String.fromCodePoint(hex ? parseInt(hex, 16) : Number(dec))))
    .replace(/\s+/g, '');
/** Whether the stored search data (FAQPage) says the same as the questions: number, order, questions and answers */
function sameAsSearchData(questions: Obj[], schema: unknown): boolean {
  if (typeof schema !== 'string') return false;
  const live = JSON.parse(schema).mainEntity as Obj[];
  return live.length === questions.length && questions.every((q, i) => bare(q.question) === bare(live[i]!.name) && bare(q.answer) === bare(live[i]!.acceptedAnswer.text));
}
export const faqSets: ValueType = {
  slug: 'faq-sets',
  labels: { ...HEAD, questions: 'Questions' },
  async entries(store) {
    const out: Obj[] = [];
    for (const f of (await store.list(FAQ_DIR)).filter((x) => x.endsWith('.json'))) {
      const key = f.split('/').pop()!.replace('.json', '');
      const e = JSON.parse(await file(store, f)) as Obj;
      const set = FAQ_SETS[key];
      if (!set) throw new Error(`${f}: say in cms/src/contentTypes/valueTypes.ts (FAQ_SETS) where this set is used`);
      out.push({ key, ...set, site: key === 'reno' || key === 'events-reno' ? 'reno' : 'main', base: e.base ?? '', ownQuestions: Boolean(e.questions) });
    }
    return out;
  },
  files: (doc) => [doc.key, ...(doc.base ? [doc.base] : [])].map((n) => `${FAQ_DIR}/${n}.json`),
  read([text, baseText], _doc) {
    const own = JSON.parse(text!) as Obj;
    const all = { ...(baseText ? (JSON.parse(baseText) as Obj) : {}), ...own };
    return {
      ...Object.fromEntries(Object.keys(HEAD).map((k) => [k, headIn(k, all[k])])),
      questions: (all.questions as Obj[]).map((q) => ({ key: q.id ?? '', question: q.question, answer: (!own.questions && own.answers?.[q.id]) || q.answer })),
    };
  },
  write([text, baseText], doc, v) {
    const own = JSON.parse(text!) as Obj;
    const base = baseText ? (JSON.parse(baseText) as Obj) : {};
    const was = faqSets.read([text!, ...(baseText ? [baseText] : [])], doc)!;
    for (const k of Object.keys(HEAD)) if (v[k] !== was[k]) { const out = headOut(k, v[k]); if (base[k] === out) delete own[k]; else own[k] = out; }
    if (!sameRows(v.questions, was.questions)) {
      if (own.questions) own.questions = (v.questions as Obj[]).map((q) => ({ ...(q.key && { id: q.key }), question: q.question, answer: q.answer }));
      else {
        const answers = Object.fromEntries((base.questions as Obj[]).flatMap((q, i) => (v.questions[i].answer === q.answer ? [] : [[q.id, v.questions[i].answer]])));
        own.answers = answers;
      }
      // the site then makes the search data from the questions (lib/data/faq.ts); back to the live texts, it uses the live data
      if (sameAsSearchData(v.questions, own.schema ?? base.schema)) delete own.edited;
      else own.edited = true;
    }
    return [stringify(own, text!, 1), ...(baseText ? [baseText] : [])];
  },
  problem(v, doc, was) {
    for (const k of Object.keys(HEAD) as (keyof typeof HEAD)[]) {
      if (v[k] === was[k]) continue;
      const why = textProblem(v[k], was[k], 'text', SITE_WIDE);
      if (why) return `${HEAD[k]} ${why}.`;
    }
    const list = v.questions as Obj[];
    if (list.length !== was.questions.length) return `The pages have places for exactly ${was.questions.length} questions: change one instead of adding or removing it.`;
    const before = new Map((was.questions as Obj[]).map((q, i) => [q.key || String(i), q]));
    if (list.map((q) => q.key).sort().join() !== (was.questions as Obj[]).map((q) => q.key).sort().join()) return 'Questions: load the page again, the list has changed.';
    if (!doc.ownQuestions && list.some((q, i) => q.question !== was.questions[i].question)) return `This set takes its questions from “${FAQ_SETS[doc.base]?.name}”: reword or move them there. Only the answers can differ here.`;
    if (new Set(list.map((q) => q.question.toLowerCase())).size !== list.length) return 'Questions: the same question is there twice.';
    for (const [i, q] of list.entries()) {
      const old = before.get(q.key || String(i))!;
      const why = q.question === old.question ? null : textProblem(q.question, '', 'text', SITE_WIDE);
      if (why) return `Question ${i + 1} ${why}.`;
      const wrong = richWrong(`Answer ${i + 1}`, q.answer, old.answer, SITE_WIDE);
      if (wrong) return wrong;
    }
    return null;
  },
};

// ---- the Google reviews: content/reviews.json, the one source of every reviews block and of the rating (lib/reviews.js)

const REVIEWS_FILE = 'content/reviews.json';
export const googleReviews: ValueType = {
  slug: 'google-reviews',
  labels: { rating: 'Rating', count: 'Number of reviews', url: 'Link to the Google reviews', reviews: 'Reviews' },
  entries: async () => [{ key: 'google', name: 'Google reviews' }],
  files: () => [REVIEWS_FILE],
  read([text]) {
    const e = JSON.parse(text!) as Obj;
    return { rating: e.rating, count: e.count, url: e.url, reviews: (e.reviews as Obj[]).map((r) => ({ name: r.n, date: r.d, text: r.t, photo: r.a })) };
  },
  write([text], _doc, v) {
    const e = JSON.parse(text!) as Obj;
    return [stringify({ ...e, rating: v.rating, count: v.count, url: v.url, reviews: (v.reviews as Obj[]).map((r) => ({ n: r.name, a: r.photo, d: r.date, t: r.text })) }, text!, 1)];
  },
  problem(v, _doc, was) {
    if (typeof v.rating !== 'number' || v.rating < 1 || v.rating > 5 || Math.round(v.rating * 10) !== v.rating * 10) return 'Rating: write it as Google shows it, such as 4.8.';
    if (!Number.isInteger(v.count) || v.count < 1) return 'Number of reviews: write a whole number.';
    if (v.url !== was.url && !/^https:\/\/[^\s"<>]+$/.test(v.url)) return 'Link to the Google reviews must start with https://';
    // two rows that move past each other: fewer would leave gaps on a wide screen
    if (v.reviews.length < 10) return 'Reviews: keep at least 10, or the two moving rows show gaps.';
    const old = new Set((was.reviews as Obj[]).map(rowText));
    for (const [i, r] of (v.reviews as Obj[]).entries()) {
      if (old.has(rowText(r))) continue;
      const who = `Review ${i + 1}${r.name ? ` (${r.name})` : ''}`;
      if (!r.name || !plain(r.text) || !r.date) return `${who} needs a name, a date and a text.`;
      if (r.photo && !isPhotoUrl(r.photo)) return `${who}: the photo needs an address starting with https://, or leave it empty.`;
    }
    return null;
  },
};

export const VALUE_TYPES: ValueType[] = [landingPages, modelPages, packagePages, faqSets, googleReviews];
