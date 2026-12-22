// The editable values of an event page copied from live (Elementor layout 1175), or of the client's own event design
// (content/client-design.json: the `imk-ev` section, which keeps the same data-ids): read from the page's HTML and put back
// into it. The event pages are drawn from these values (lib/data/eventPages.ts); writing them into a copy is for its
// description and for a new event that has no data yet. Plain JavaScript without imports, so scripts/extract-event-pages.mjs reads them the same way as the site.
// Every value that stands on the page twice (computer and phone layout, the RSVP forms) is written in all its places.

/** @typedef {{ title: string, date: string, startTime: string, endTime: string, locationName: string, address: string, introHtml: string, photo: { url: string, alt: string } }} EventFields */

const TITLE = '98dcb45';
const PHOTO = '2b6ca6f';
const INTRO = ['62789c8', 'b9c851e']; // the webinar pages have their text in the second
const BOXES = { date: ['fb2ed63', '903bd76'], startTime: ['50cb236', '61d7e85'], endTime: ['78f88ec', '697414f'], locationName: ['b537550', '0933c43'] };

const ENTITIES = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: '\u00a0' };
export const decode = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&(amp|quot|apos|lt|gt|nbsp);/g, (_, e) => ENTITIES[e]);
export const text = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const attribute = (s) => text(s).replace(/"/g, '&quot;');
export const tidy = (s) => decode(s).replace(/\s+/g, ' ').trim();

/** [start, end] of what is inside the element with this Elementor id (a div, or a span in the client's design) */
export function inside(html, id) {
  const at = html.indexOf(`data-id="${id}"`);
  if (at < 0) return null;
  const start = html.indexOf('>', at) + 1;
  const name = html.slice(html.lastIndexOf('<', at) + 1).match(/^\w+/)[0];
  const tags = new RegExp(`<(\\/?)${name}\\b[^>]*>`, 'g');
  tags.lastIndex = start;
  let depth = 1;
  for (let m; (m = tags.exec(html)); ) {
    depth += m[1] ? -1 : 1;
    if (!depth) return [start, m.index];
  }
  return null;
}

/** [start, end] of the part `re` captures inside the element, without the spaces around it */
function spot(html, id, re) {
  const range = inside(html, id);
  const m = range && re.exec(html.slice(...range));
  if (!m) return null;
  const start = range[0] + m.index + m[0].indexOf(m[1], m[0].indexOf('>') + 1);
  const lead = m[1].length - m[1].trimStart().length;
  return [start + lead, start + lead + m[1].trim().length];
}
const HEADING = /<h1\b[^>]*>([\s\S]*?)<\/h1>/;
const BOX = /<span\s*>([\s\S]*?)<\/span>/; // the icon's span has a class
const CLIENT_BOX = /<span class="elementor-icon-box-title">([\s\S]*?)<\/span>/; // in <span class="imk-ev__v" data-id="…">
/** where a date, time or place box shows its value */
const boxSpot = (html, id) => spot(html, id, BOX) ?? spot(html, id, CLIENT_BOX);
/** the client's design: the end time has its own dash before it, so the value is written without one */
const clientBox = (html, id) => html.includes(`class="imk-ev__v" data-id="${id}"`);
const MAP = /<iframe\b[^>]*\bsrc="https:\/\/maps\.google\.com\/maps\?q=[^>]*>/;

export const introSpot = (html) => {
  for (const id of INTRO) {
    const r = inside(html, id);
    if (!r) continue;
    const s = html.slice(...r);
    return [r[0] + (s.length - s.trimStart().length), r[0] + s.trimEnd().length];
  }
  return null;
};
export const photoTag = (html) => {
  const r = inside(html, PHOTO);
  const m = r && /<img\b[^>]*>/.exec(html.slice(...r));
  return m ? [r[0] + m.index, r[0] + m.index + m[0].length] : null;
};
export const attr = (tag, name) => decode(tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? '');
const at = (html, s) => (s ? tidy(html.slice(...s)) : '');

/** @returns {EventFields | null} null when the HTML is not an event page of this layout */
export function readEvent(html) {
  const title = spot(html, TITLE, HEADING);
  const photo = photoTag(html);
  if (!title || !photo) return null;
  const box = (k) => at(html, boxSpot(html, BOXES[k][0]));
  const intro = introSpot(html);
  const img = html.slice(...photo);
  return {
    title: at(html, title),
    date: box('date'),
    startTime: box('startTime'),
    endTime: box('endTime').replace(/^[-–]\s*/, ''),
    locationName: box('locationName'),
    address: attr(html.match(MAP)?.[0] ?? '', 'title'),
    introHtml: intro ? html.slice(...intro) : '',
    photo: { url: attr(img, 'src'), alt: attr(img, 'alt') },
  };
}

/** Names of the values that stand on the page twice with different content */
export const twinsDiffer = (html) => Object.entries(BOXES).filter(([, [a, b]]) => at(html, boxSpot(html, a)) !== at(html, boxSpot(html, b))).map(([k]) => k);

export const replaceAt = (html, s, value) => (s ? html.slice(0, s[0]) + value + html.slice(s[1]) : html);
export const newPhoto = (tag, { url, alt }, sameFile) => {
  let out = tag.replace(/(\salt=")[^"]*"/, (_, a) => `${a}${attribute(alt)}"`);
  // a photo without a description stays without one
  if (alt && !/\salt="/.test(out)) out = out.replace(/^<img\b/, `<img alt="${attribute(alt)}"`);
  // another file: the sizes and smaller copies of the old one no longer apply
  if (!sameFile) out = out.replace(/\s(?:srcset|sizes|width|height)="[^"]*"/g, '').replace(/(\ssrc=")[^"]*"/, (_, a) => `${a}${attribute(url)}"`);
  return out;
};

/** The names of the values in `fields` that are not what the page shows */
export function eventChanges(was, fields) {
  return Object.keys(was).filter((k) => (k === 'photo' ? was.photo.url !== fields.photo.url || was.photo.alt !== fields.photo.alt : was[k] !== fields[k]));
}

/** The page with `fields` in place of its own values. Unchanged values leave the HTML untouched.
 *  @param {string} html @param {EventFields} fields */
export function writeEvent(html, fields) {
  const was = readEvent(html);
  if (!was) return html;
  let out = html;
  for (const k of eventChanges(was, fields)) {
    if (k === 'photo') {
      const r = photoTag(out);
      out = replaceAt(out, r, newPhoto(out.slice(...r), fields.photo, was.photo.url === fields.photo.url));
    } else if (k === 'introHtml') out = replaceAt(out, introSpot(out), fields.introHtml);
    else if (k === 'address')
      out = out.replace(new RegExp(MAP, 'g'), (tag) =>
        tag
          .replace(/(maps\?q=)[^&"]*/, (_, a) => a + encodeURIComponent(fields.address))
          .replace(/(\s(?:title|aria-label)=")[^"]*"/g, (_, a) => `${a}${attribute(fields.address)}"`));
    else if (k === 'title') {
      out = replaceAt(out, spot(out, TITLE, HEADING), text(fields.title));
      // the RSVP forms send the event's name with the reservation
      out = out.replace(/<input\b[^>]*\bname="(?:form_fields\[posttitle\]|referer_title)"[^>]*>/g, (tag) =>
        tag.replace(/(\svalue=")([^"]*)"/, (all, a, v) => (tidy(v).startsWith(was.title) ? `${a}${attribute(fields.title + tidy(v).slice(was.title.length))}"` : all)));
    } else
      for (const id of BOXES[k]) {
        const client = clientBox(out, id);
        out = replaceAt(out, boxSpot(out, id), text(k === 'endTime' && fields.endTime && !client ? `- ${fields.endTime}` : fields[k]));
        // no end time: no dash after the start time
        if (k === 'endTime' && client)
          out = out.replace(new RegExp(`(<span class="imk-ev__dash">)[^<]*(</span><span class="imk-ev__v" data-id="${id}">)`), `$1${fields.endTime ? '–' : ''}$2`);
      }
  }
  return out;
}

const CARD = /<div class="event-card">[\s\S]*?class="event-link">/g;
/** The event cards of a list page, with the changed values of each event.
 *  @param {string} html @param {(path: string) => { was: EventFields, now: EventFields } | null} edited */
export function writeEventCards(html, edited) {
  return html.replace(CARD, (card) => {
    const path = card.match(/<a href="(?:https:\/\/imkatconstruction\.com)?(\/[^"]+)"/)?.[1];
    const e = path && edited(path);
    if (!e) return card;
    const changed = eventChanges(e.was, e.now);
    const put = (re, value) => { card = card.replace(re, (all, a, b, c) => a + b.replace(/\S[\s\S]*\S|\S/, () => text(value)) + c); };
    const p = (cls) => new RegExp(`(<div class="${cls}">[\\s\\S]*?<p>)([\\s\\S]*?)(</p>)`);
    if (changed.includes('title')) put(/(<h3 class="event-title">\s*<a\b[^>]*>)([\s\S]*?)(<\/a>)/, e.now.title);
    if (changed.includes('address') || changed.includes('locationName')) put(p('event-location'), e.now.address || e.now.locationName);
    if (changed.includes('startTime') || changed.includes('endTime')) put(p('event-time'), [e.now.startTime, e.now.endTime].filter(Boolean).join(' - '));
    if (changed.includes('date')) put(p('event-date'), e.now.date);
    if (changed.includes('photo')) card = card.replace(/(<div class="event-image">\s*)(<img\b[^>]*>)/, (_, a, tag) => a + newPhoto(tag, e.now.photo, e.was.photo.url === e.now.photo.url));
    return card;
  });
}
