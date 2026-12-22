// The editable values of a finished-project page copied from live (Elementor layout 7233), for
// scripts/extract-copies.mjs.
import { attr, inside, tidy } from '../../lib/html/eventFields.mjs';

const HEADINGS = { title: '3b77106', highlightTitle: 'b8c3446' };
const TEXTS = { location: '98cd508', area: 'eb56a7e', bedrooms: '8b58e6d', bathrooms: '337637a', yearBuilt: '27e7683', style: '94266c2', details: '86b0435', highlightText: 'e36d7ab' };
const TOUR = '08f5ffc';
const VIDEO = '0f8b416';
const SLIDER = 'b2f6e89'; // all top photos (phones)
const GALLERY = '8cf8557';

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
// the Reno pages write it between single quotes
const settingsOf = (tag) => JSON.parse(attr(tag, 'data-settings') || tag.match(/\sdata-settings='([^']*)'/)?.[1] || '{}');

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

/** @returns {import('../../lib/html/projectFields.mjs').ProjectFields | null} null when the HTML is not a project page of this layout */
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
