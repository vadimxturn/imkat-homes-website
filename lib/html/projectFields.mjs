// The editable values of a finished-project page (Elementor layout 7233): read from the page's HTML and put back into it,
// and into the project's cards on other pages. Plain JavaScript, so scripts/extract-project-pages.mjs reads them the same
// way as the site. A value that is not changed leaves the HTML as it is.
import { attr, attribute, inside, newPhoto, replaceAt, text, tidy } from './eventFields.mjs';

/** @typedef {{ url: string, alt: string }} Photo */
/** @typedef {{ title: string, location: string, area: string, bedrooms: string, bathrooms: string, yearBuilt: string, style: string, details: string, highlightTitle: string, highlightText: string, tourUrl: string, videoUrl: string, videoCover: string, topPhotos: Photo[], gallery: Photo[] }} ProjectFields */

const HEADINGS = { title: '3b77106', highlightTitle: 'b8c3446' };
const TEXTS = { location: '98cd508', area: 'eb56a7e', bedrooms: '8b58e6d', bathrooms: '337637a', yearBuilt: '27e7683', style: '94266c2', details: '86b0435', highlightText: 'e36d7ab' };
const CRUMB = 'ea8b456'; // the project's name in the trail above the title
const TOUR = '08f5ffc';
const VIDEO = '0f8b416';
const HERO = '0d9131e'; // the large photo on computers: the first top photo, a background from the page's styles
const COVER = 'ce1fb7e'; // four photos beside the title (computers): the top photos without the first
const SLIDER = 'b2f6e89'; // all top photos (phones)
const GALLERY = '8cf8557';
const COUNT = '39fb976';

const trimmed = (html, r) => {
  const s = html.slice(...r);
  const lead = s.length - s.trimStart().length;
  return [r[0] + lead, r[0] + lead + s.trim().length];
};
function headingSpot(html, id) {
  const r = inside(html, id);
  const m = r && /<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/.exec(html.slice(...r));
  if (!m) return null;
  const start = r[0] + m.index + m[0].indexOf('>') + 1;
  return trimmed(html, [start, start + m[2].length]);
}
const textSpot = (html, id) => { const r = inside(html, id); return r && trimmed(html, r); };
const spotOf = (html, k) => (HEADINGS[k] ? headingSpot(html, HEADINGS[k]) : textSpot(html, TEXTS[k]));

const A = /<a\b[^>]*>/;
const tagIn = (html, id, re) => {
  const r = inside(html, id);
  const m = r && re.exec(html.slice(...r));
  return m ? [r[0] + m.index, r[0] + m.index + m[0].length] : null;
};
/** The opening tag of the widget itself: it holds the video's settings */
const widgetTag = (html, id) => {
  const i = html.indexOf(`data-id="${id}"`);
  return i < 0 ? null : [html.lastIndexOf('<', i), html.indexOf('>', i) + 1];
};
const settingsOf = (tag) => JSON.parse(attr(tag, 'data-settings') || '{}');

/** [start, end] of each item of a photo list, and the whole run from the first to the last */
const items = (html, id, re) => {
  const r = inside(html, id);
  return r ? [...html.slice(...r).matchAll(re)].map((m) => [r[0] + m.index, r[0] + m.index + m[0].length]) : [];
};
const LINKS = /<a\b[^>]*\be-gallery-item\b[\s\S]*?<\/a>/g;
const SLIDES = /<div class="slide">[\s\S]*?<\/div>/g;
const THUMBS = /<div class="thumb">[\s\S]*?<\/div>/g;
const imgOf = (s) => s.match(/<img\b[^>]*>/)?.[0] ?? '';
const linkPhoto = (s) => ({ url: attr(s.match(A)[0], 'href'), alt: attr(s.match(/<div\b[^>]*\be-gallery-image\b[^>]*>/)?.[0] ?? '', 'aria-label') });

/** @returns {ProjectFields | null} null when the HTML is not a project page of this layout */
export function readProject(html) {
  if (!headingSpot(html, HEADINGS.title) || !inside(html, GALLERY)) return null;
  const get = (k) => { const s = spotOf(html, k); return s ? tidy(html.slice(...s)) : ''; };
  const cut = (id, re) => items(html, id, re).map((r) => html.slice(...r));
  const tour = tagIn(html, TOUR, A);
  const video = widgetTag(html, VIDEO);
  const slides = cut(SLIDER, SLIDES);
  return {
    title: get('title'), location: get('location'), area: get('area'), bedrooms: get('bedrooms'), bathrooms: get('bathrooms'),
    yearBuilt: get('yearBuilt'), style: get('style'), details: get('details'), highlightTitle: get('highlightTitle'), highlightText: get('highlightText'),
    tourUrl: tour ? attr(html.slice(...tour), 'href') : '',
    videoUrl: video ? (settingsOf(html.slice(...video)).youtube_url ?? '') : '',
    videoCover: video ? (settingsOf(html.slice(...video)).image_overlay?.url ?? '') : '',
    topPhotos: cut(SLIDER, THUMBS).map((t, i) => ({ url: attr(imgOf(t), 'src'), alt: attr(imgOf(slides[i] ?? t), 'alt') })),
    gallery: cut(GALLERY, LINKS).map(linkPhoto),
  };
}

/** The names of the values in `fields` that are not those of `was` */
export const projectChanges = (was, fields) => Object.keys(was).filter((k) => JSON.stringify(was[k]) !== JSON.stringify(fields[k]));

/** A photo list with `now` in place of `was`: a photo that stays keeps its markup, another takes over the markup at its place */
function writeList(html, id, re, was, now, change) {
  const at = items(html, id, re);
  if (!at.length || at.length !== was.length) return html;
  const old = at.map((r) => html.slice(...r));
  const between = at.length > 1 ? html.slice(at[0][1], at[1][0]) : '\n';
  const out = now.map((photo, i) => {
    const same = was.findIndex((w) => w.url === photo.url);
    if (same >= 0) return was[same].alt === photo.alt ? old[same] : change(old[same], photo, true);
    return change(old[Math.min(i, old.length - 1)], photo, false);
  });
  return html.slice(0, at[0][0]) + out.join(between) + html.slice(at.at(-1)[1]);
}
const slide = (s, photo, sameFile) => s.replace(/<img\b[^>]*>/, (tag) => newPhoto(tag, photo, sameFile));
const link = (slideshow) => (s, photo, sameFile) => {
  let out = s.replace(/(<div\b[^>]*\baria-label=")[^"]*"/, (_, a) => `${a}${attribute(photo.alt)}"`);
  if (sameFile) return out;
  // Elementor's lightbox: which photo a click opens, as WordPress writes it (id 0: not in its media library)
  const open = Buffer.from(JSON.stringify({ id: 0, url: photo.url, slideshow }).replace(/\//g, '\\/'), 'utf8').toString('base64').replace(/=/g, '%3D');
  const name = decodeURIComponent(photo.url.split('/').pop().replace(/\.\w+$/, '').replace(/%(?![0-9a-f]{2})/gi, ''));
  const put = (attrName, value) => { out = out.replace(new RegExp(`(\\s${attrName}=")[^"]*"`), (_, a) => `${a}${value}"`); };
  put('href', attribute(photo.url));
  put('data-thumbnail', attribute(photo.url));
  put('data-elementor-lightbox-title', attribute(name));
  put('data-e-action-hash', `#elementor-action%3Aaction%3Dlightbox%26settings%3D${open}`);
  return out.replace(/\sdata-elementor-lightbox-description="[^"]*"/, '');
};

const heroStyle = (url) => `background-image:url('${url.replace(/'/g, '%27')}')`;
/** The large photo written into the page in place of the one in its styles, or undefined */
export function heroPhoto(html) {
  const tag = widgetTag(html, HERO);
  return tag ? attr(html.slice(...tag), 'style').match(/url\('([^']+)'\)/)?.[1] : undefined;
}

/** The page with `fields` in place of its own values.
 *  @param {string} html @param {ProjectFields} fields */
export function writeProject(html, fields) {
  const was = readProject(html);
  if (!was) return html;
  let out = html;
  for (const k of projectChanges(was, fields)) {
    if (k === 'tourUrl') {
      const r = tagIn(out, TOUR, A);
      const tag = r && out.slice(...r).replace(/\shref="[^"]*"/, '').replace(/\selementor-button-link\b/, '');
      if (r) out = replaceAt(out, r, fields.tourUrl ? tag.replace(/(\sclass="elementor-button)\b/, `$1 elementor-button-link`).replace(/^<a\b/, () => `<a href="${attribute(fields.tourUrl)}"`) : tag);
    } else if (k === 'videoUrl') {
      const r = widgetTag(out, VIDEO);
      if (r) out = replaceAt(out, r, out.slice(...r).replace(/(\sdata-settings=")[^"]*"/, (all, a) => {
        const settings = JSON.stringify({ ...settingsOf(out.slice(...r)), youtube_url: fields.videoUrl }).replace(/\//g, '\\/');
        return `${a}${attribute(settings)}"`;
      }));
    } else if (k === 'videoCover') {
      // in the widget's settings, and as the background of the layer with the play button
      const r = widgetTag(out, VIDEO);
      if (r) out = replaceAt(out, r, out.slice(...r).replace(/(\sdata-settings=")[^"]*"/, (all, a) => {
        const settings = settingsOf(out.slice(...r));
        return `${a}${attribute(JSON.stringify({ ...settings, image_overlay: { ...settings.image_overlay, url: fields.videoCover } }).replace(/\//g, '\\/'))}"`;
      }));
      const layer = tagIn(out, VIDEO, /<div\b[^>]*\belementor-custom-embed-image-overlay\b[^>]*>/);
      if (layer) out = replaceAt(out, layer, out.slice(...layer).replace(/url\([^)]*\)/, () => `url(${attribute(fields.videoCover)})`));
    } else if (k === 'topPhotos') {
      const hero = widgetTag(out, HERO);
      if (hero && was.topPhotos[0].url !== fields.topPhotos[0].url) out = replaceAt(out, hero, out.slice(...hero).replace(/>$/, () => ` style="${attribute(heroStyle(fields.topPhotos[0].url))}">`));
      out = writeList(out, SLIDER, SLIDES, was.topPhotos, fields.topPhotos, slide);
      out = writeList(out, SLIDER, THUMBS, was.topPhotos, fields.topPhotos, slide);
      out = writeList(out, COVER, LINKS, was.topPhotos.slice(1), fields.topPhotos.slice(1), link(COVER));
    } else if (k === 'gallery') {
      out = writeList(out, GALLERY, LINKS, was.gallery, fields.gallery, link(GALLERY));
      const r = inside(out, COUNT);
      if (r) out = replaceAt(out, r, out.slice(...r).replace(/VIEW ALL \d+ PHOTOS/, `VIEW ALL ${fields.gallery.length} PHOTOS`));
    } else {
      out = replaceAt(out, spotOf(out, k), text(fields[k]));
      if (k === 'title') {
        const crumb = inside(out, CRUMB);
        if (crumb) out = replaceAt(out, crumb, out.slice(...crumb).replace(/(<a\b[^>]*>)([^<]*)(<\/a>)/, (all, a, t, b) => (tidy(t) === was.title ? a + text(fields.title) + b : all)));
        out = out.replace(/<input\b[^>]*\bname="(?:form_fields\[posttitle\]|referer_title)"[^>]*>/g, (tag) =>
          tag.replace(/(\svalue=")([^"]*)"/, (all, a, v) => (tidy(v).startsWith(was.title) ? `${a}${attribute(fields.title + tidy(v).slice(was.title.length))}"` : all)));
      }
    }
  }
  return out;
}

/** A photo's file without its size, to see whether a card shows the same one */
const fileOf = (url) => url.split('/').pop().replace(/\.\w+$/, '').replace(/-\d+x\d+$/, '').replace(/-scaled$/, '');
const CARD = /<div class="project-item(?:-mg)?">/g;

/** The project cards in `html` (large ones and the small ones on phones) with the changed values of each project.
 *  @param {string} html @param {(path: string) => { was: ProjectFields, now: ProjectFields } | null} edited */
export function writeProjectCards(html, edited) {
  let out = '';
  let done = 0;
  CARD.lastIndex = 0;
  for (let m; (m = CARD.exec(html)); ) {
    // to the end of the card's own <div>
    const tags = /<(\/?)div\b[^>]*>/g;
    tags.lastIndex = m.index + m[0].length;
    let end = html.length;
    for (let depth = 1, t; (t = tags.exec(html)); ) if (!(depth += t[1] ? -1 : 1)) { end = tags.lastIndex; break; }
    const card = html.slice(m.index, end);
    const path = card.match(/<a\b[^>]*\bhref="(?:https:\/\/(?:www\.)?imkatconstruction\.com)?(\/[^"#?]+)"/)?.[1];
    const e = path && edited(path.replace(/^\/(?:sacramento|san-jose|bay-area|walnut-creek)\//, '/'));
    out += html.slice(done, m.index) + (e ? writeCard(card, e) : card);
    done = CARD.lastIndex = end;
  }
  return done ? out + html.slice(done) : html;
}
function writeCard(card, { was, now }) {
  const changed = projectChanges(was, now);
  const put = (re, to) => { card = card.replace(re, (all, a, b, c) => a + b.replace(/\S[\s\S]*\S|\S/, (t) => text(to(tidy(t)))) + c); };
  const p = (cls) => new RegExp(`(<div class="${cls}">[\\s\\S]*?<p>)([\\s\\S]*?)(</p>)`);
  // the cards say "Sacramento CA" and "2 Bedroom" where the page says "Sacramento" and "2"
  const part = (k) => (t) => (was[k] && t.includes(was[k]) ? t.replace(was[k], () => now[k]) : now[k]);
  const count = (k) => (t) => (/\d/.test(t) && /^\d/.test(now[k]) ? t.replace(/\d[\d,.]*/, () => now[k]) : now[k]);
  if (changed.includes('title')) {
    put(/(<h2 class="project-title">)([\s\S]*?)(<\/h2>)/, () => now.title);
    put(/(<h3 class="project-title-mg">\s*<a\b[^>]*>)([\s\S]*?)(<\/a>)/, () => now.title);
  }
  if (changed.includes('location')) for (const cls of ['project-location', 'project-location-mg']) put(p(cls), part('location'));
  [['area', 'project-area'], ['bedrooms', 'bedroom'], ['bathrooms', 'bathroom']].forEach(([k, cls], i) => {
    if (!changed.includes(k)) return;
    put(p(cls), count(k));
    let n = -1; // the small card's facts have no names, only an order
    card = card.replace(/(<span class="meta-item-mg">[\s\S]*?<\/svg>)([\s\S]*?)(<\/span>)/g, (all, a, b, c) => (++n === i ? a + b.replace(/\S[\s\S]*\S|\S/, (t) => text(count(k)(tidy(t)))) + c : all));
  });
  const photo = now.topPhotos[0];
  if (photo && was.topPhotos[0] && JSON.stringify(photo) !== JSON.stringify(was.topPhotos[0]))
    card = card.replace(/<img\b[^>]*>/g, (tag) => (fileOf(attr(tag, 'src')) === fileOf(was.topPhotos[0].url) ? newPhoto(tag, photo, photo.url === was.topPhotos[0].url) : tag));
  return card;
}
