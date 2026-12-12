import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { convertLexicalToHTML } from '@payloadcms/richtext-lexical/html';
import { cmsTemplate, listEntries, SITE_PREFIX, ROUTE } from './cms.js';
import { imageOf } from './renderPost.js';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (v) => (v && typeof v === 'object' ? convertLexicalToHTML({ data: v, disableContainer: true }) : String(v || ''));
const fill = (tpl, vals) => tpl.replace(/\{\{([A-Z_0-9]+)\}\}/g, (m, k) => (k in vals ? vals[k] : m));
const img = (url, alt, extra = '') => (url ? `<img src="${esc(url)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}/>` : '');
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64');

export const fmtDay = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : '';

export const entryUrl = (collection, d) => `${SITE_PREFIX[d.site]}${ROUTE[collection]}/${d.slug}/`;

const photos = (list) => (list || []).map((p) => imageOf(p)).filter((p) => p.url);

// ---------------------------------------------------------------- events
function eventTime(d) {
  return [d.startTime, d.endTime].filter(Boolean).join(' - ');
}

export function eventCard(d) {
  const tpl = cmsTemplate(`events-template-${d.site}`).card || cmsTemplate('events-template-main').card;
  const h = imageOf(d.heroImage);
  return fill(tpl, {
    IMG: img(h.url, h.alt, 'class="attachment-large size-large wp-post-image"'),
    URL: esc(entryUrl('events', d)),
    TITLE: esc(d.title),
    LOCATION: esc(d.locationName || ''),
    TIME: esc(eventTime(d)),
    DATE: esc(fmtDay(d.eventDate)),
  });
}

export function renderEvent(d) {
  const tpl = cmsTemplate(`events-template-${d.site}`);
  const h = imageOf(d.heroImage);
  const q = encodeURIComponent(d.address || '');
  const map = d.address
    ? `<div class="elementor-custom-embed"><iframe loading="lazy" src="https://maps.google.com/maps?q=${q}&amp;t=m&amp;z=11&amp;output=embed&amp;iwloc=near" title="${esc(d.address)}" aria-label="${esc(d.address)}"></iframe></div>`
    : '';
  const html = fill(tpl.html, {
    HERO: img(h.url, h.alt, 'class="attachment-full size-full" fetchpriority="high" loading="eager"').replace('loading="lazy" ', ''),
    TITLE: esc(d.headline || d.title),
    INTRO: rich(d.intro),
    LOCATION: esc(d.locationName || ''),
    START: esc(d.startTime || ''),
    END: esc(d.endTime || ''),
    DATE: esc(fmtDay(d.eventDate)),
    MAP: map,
  });
  return { tpl, html };
}

// upcoming events, soonest first (from today, Pacific time)
export async function upcomingEvents(site) {
  const today = new Date(new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }) + 'T00:00:00Z').toISOString();
  return listEntries('events', site, { sort: 'eventDate', where: [{ eventDate: { greater_than_equal: today } }] });
}

// ---------------------------------------------------------------- projects
const projectVals = (d) => {
  const f = photos(d.featuredPhotos);
  const g = photos(d.gallery);
  const main = f[0] || g[0] || { url: '', alt: '' };
  return {
    URL: esc(entryUrl('projects', d)),
    TITLE: esc(d.title),
    LOCATION: esc(d.location || ''),
    AREA: esc(d.area || ''),
    BEDROOMS: esc(d.bedrooms ?? ''),
    BATHROOMS: esc(d.bathrooms ?? ''),
    ID: esc(d.id),
    IMG: img(main.url, main.alt, 'class="attachment-full size-full wp-post-image"'),
    IMG2: img(main.url, main.alt, 'class="hover-image wp-post-image"'),
  };
};

export function projectItem(d) {
  const tpl = cmsTemplate(`projects-template-${d.site}`);
  return fill(tpl.projectItem, projectVals(d));
}

export function projectCardDesktop(d) {
  const tpl = cmsTemplate(`projects-template-${d.site}`);
  const v = projectVals(d);
  return fill(tpl.cardWrapOpen || '<div class="project-card-wrap">', v) + fill(tpl.projectItem, v) + '</div>';
}

export function projectCardMobile(d) {
  const tpl = cmsTemplate(`projects-template-${d.site}`);
  const v = projectVals(d);
  return tpl.mobileCard ? fill(tpl.mobileCard, { ...v, IMG: v.IMG.replace('attachment-full size-full', 'attachment-medium size-medium') }) : '';
}

export async function listProjects(site) {
  return listEntries('projects', site, { sort: 'order' });
}

export const PROJECTS_PER_PAGE = 9;

export async function projectsPage(site, page = 1, bedroom = '') {
  let all = await listProjects(site);
  if (bedroom) all = all.filter((d) => String(d.bedrooms) === String(bedroom));
  const items = all.slice((page - 1) * PROJECTS_PER_PAGE, page * PROJECTS_PER_PAGE);
  return {
    total: all.length,
    totalPages: Math.max(1, Math.ceil(all.length / PROJECTS_PER_PAGE)),
    desktop: items.map(projectCardDesktop).join(''),
    mobile: items.map(projectCardMobile).join(''),
  };
}

function galleryItems(tpl, list, slideshow) {
  return list
    .map((p) => {
      const hash = encodeURIComponent(`#elementor-action:action=lightbox&settings=${b64({ url: p.url, slideshow })}`).replace('%23', '#');
      return tpl.galleryItem
        .replace(/href="[^"]*"/, `href="${esc(p.url)}"`)
        .replace(/data-e-action-hash="[^"]*"/, `data-e-action-hash="${hash}"`)
        .replace(/data-elementor-lightbox-slideshow="[^"]*"/, `data-elementor-lightbox-slideshow="${slideshow}"`)
        .replace(/data-elementor-lightbox-title="[^"]*"/, `data-elementor-lightbox-title="${esc(p.alt)}"`)
        .replace(/data-thumbnail="[^"]*"/, `data-thumbnail="${esc(p.url)}"`)
        .replace(/aria-label="[^"]*"/, `aria-label="${esc(p.alt)}"`);
    })
    .join('');
}

const swapImg = (proto, p) =>
  proto.replace(/<img[^>]*>/, img(p.url, p.alt, 'class="attachment-large size-large"'));

export async function renderProject(d) {
  const tpl = cmsTemplate(`projects-template-${d.site}`);
  const f = photos(d.featuredPhotos);
  const g = photos(d.gallery);
  const feat = f.length ? f : g.slice(0, 5);
  const top = feat.slice(1, 5);
  const others = (await listProjects(d.site)).filter((x) => x.slug !== d.slug).slice(0, 3);
  const video = d.videoUrl
    ? JSON.stringify({ youtube_url: d.videoUrl, show_image_overlay: d.videoCover ? 'yes' : '', video_type: 'youtube', controls: 'yes', image_overlay: d.videoCover ? { url: d.videoCover } : undefined })
    : '';
  const html = fill(tpl.html, {
    TITLE: esc(d.title),
    URL: esc(entryUrl('projects', d)),
    COUNT: String(g.length || feat.length),
    SLIDES: feat.map((p) => swapImg(tpl.slide, p)).join(''),
    THUMBS: feat.map((p) => swapImg(tpl.thumb, p)).join(''),
    GAL_TOP: galleryItems(tpl, top, 'ce1fb7e'),
    GAL_GALLERY: galleryItems(tpl, g.length ? g : feat, '8cf8557'),
    LOCATION: esc(d.location || ''),
    AREA: esc(d.area || ''),
    BEDROOMS: esc(d.bedrooms ?? ''),
    BATHROOMS: esc(d.bathrooms ?? ''),
    YEAR: esc(d.yearBuilt || ''),
    STYLE: esc(d.style || ''),
    DESCRIPTION: rich(d.description),
    HIGHLIGHTS: rich(d.highlights),
    TOUR3D_CLASS: d.tour3dUrl ? '' : 'hide-link',
    TOUR3D_URL: esc(d.tour3dUrl || '#'),
    VIDEO_SETTINGS: esc(video),
    VIDEO_COVER: esc(d.videoCover || ''),
    VIDEO_OPEN: video ? '' : '<!--',
    VIDEO_CLOSE: video ? '' : '-->',
    RELATED: others.map(projectItem).join(''),
  });
  return { tpl, html };
}

// ---------------------------------------------------------------- cities
const nl = (s) => esc(s).replace(/\n+/g, ' ');
const CITY_ICONS = [
  '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  '<path d="M2 12 8 7l6 5"/><path d="M4 11v9h8v-9"/><path d="M14 12l4-3 4 3v8h-8"/>',
  '<path d="M3 10 12 4l9 6v10H3z"/><path d="M7 20v-7h10v7M7 16h10"/>',
  '<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M4 13h16"/>',
];
const optionLink = (t) => (/garage/i.test(t) ? ['/garage-conversion/', 'Learn more →'] : /detached|cottage/i.test(t) ? ['/detached-adu/', 'Learn more →'] : ['/adu-models/', 'See models →']);
export function renderCity(d) {
  const tpl = cmsTemplate('city-template-main');
  const h = imageOf(d.heroImage);
  const n = d.name;
  const near = (d.nearby || []).filter((c) => c && typeof c === 'object' && c.slug && c._status !== 'draft');
  const options = (d.options || []).filter((o) => o && o.title);
  const rules = d.h_rules || `${n} ADU Regulations Made Simple`;
  const has = (v) => v != null && v !== '';
  const html = fill(tpl.html, {
    CITY: esc(n), COUNTY: esc(d.county), REGION: esc(d.region || 'Northern California'), HERO: esc(h.url || ''),
    H_HERO: esc(d.h_hero || `ADU Builders in ${n}, CA`), INTRO: nl(d.intro),
    HERO_CHECKS: (d.hero_checks || []).filter((x) => x && x.text).map((x) => `<li>${esc(x.text)}</li>`).join(''),
    H_TRUSTED: esc(d.h_trusted || `Trusted ADU Builders for ${n} Homeowners`), TRUSTED: nl(d.trusted),
    STATS: (d.stats || []).filter((x) => x && x.value).map((x) => `<li><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></li>`).join(''),
    H_OPTIONS: esc(d.h_options || `ADU Options That Fit ${n} Homes`), OPTIONS_LEAD: nl(d.options_lead),
    OPTIONS: options.map((o, i) => {
      const [href, label] = optionLink(o.title);
      return `<li><span class="imk-svc-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${CITY_ICONS[i % CITY_ICONS.length]}</svg></span><h3>${esc(o.title)}</h3><p>${nl(o.text)}</p><a class="imk-svc__link" href="${href}">${label}</a></li>`;
    }).join(''),
    H_ESTIMATE: esc(d.h_estimate || `Estimate Your ${n} ADU Cost`), ESTIMATE: nl(d.estimate),
    H_RULES: esc(rules), REGULATIONS: nl(d.regulations),
    RULES_EXTRA: /regulat|rule|requirement|permit|approval|zoning|code/i.test(rules) ? tpl.rulesList : '',
    H_PROCESS: esc(d.h_process || 'A Simple, Predictable ADU Process'), PROCESS: nl(d.process),
    PROJECTS_TEXT: nl(d.projects_text || 'From Sacramento to the Bay Area, every IMKAT project reflects craftsmanship, trust and long-term value.'),
    H_REASONS: esc(d.h_reasons || `Smart Reasons to Build an ADU on Your ${n} Property`), REASONS: nl(d.reasons),
    H_CTA: esc(d.h_cta || `Request a Free ${n} ADU Estimate`), CTA: nl(d.cta), PROJECTS: tpl.projects,
    NEARBY: near.map((c) => `<li><a href="/cities/${esc(c.slug)}/">${esc(c.name)}</a></li>`).join(''),
    MAP_Q: encodeURIComponent(`${n}, CA`),
    MAP_CITY: esc(has(d.lat) && has(d.lng) ? JSON.stringify({ name: n, lat: d.lat, lng: d.lng }) : ''),
    MAP_NEAR: esc(JSON.stringify(near.filter((c) => has(c.lat) && has(c.lng)).map((c) => ({ name: c.name, lat: c.lat, lng: c.lng, url: `/cities/${c.slug}/` })))),
  });
  return { tpl, html };
}

// ---------------------------------------------------------------- shared
export function entryMetadata(collection, d) {
  const seo = d.seo || {};
  const p = entryUrl(collection, d);
  const image =
    seo.ogImage ||
    (collection === 'events' || collection === 'cities' ? imageOf(d.heroImage).url : (photos(d.featuredPhotos)[0] || photos(d.gallery)[0] || {}).url);
  const title = seo.metaTitle || d.title || `ADU Builders in ${d.name}, CA | IMKAT Homes`;
  return {
    title: { absolute: title },
    description: seo.metaDescription || undefined,
    alternates: { canonical: p },
    robots: seo.noindex ? { index: false, follow: true } : undefined,
    openGraph: { title, description: seo.metaDescription || undefined, url: p, images: image ? [image] : [] },
  };
}

export function entrySchema(collection, d, siteUrl) {
  const seo = d.seo || {};
  if (Array.isArray(seo.schema) && seo.schema.length) return seo.schema.map((s) => (typeof s === 'string' ? s : JSON.stringify(s)));
  const url = siteUrl + entryUrl(collection, d);
  if (collection === 'cities') {
    const tpl = cmsTemplate('city-template-main');
    return [tpl.faqSchema, JSON.stringify({
      '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: 'IMKAT Homes', url, telephone: '+1-916-702-7802',
      areaServed: { '@type': 'City', name: `${d.name}, CA` }, description: seo.metaDescription || undefined,
    })].filter(Boolean);
  }
  if (collection === 'events') {
    return [JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Event', name: d.title, startDate: d.eventDate, url,
      image: imageOf(d.heroImage).url || undefined, eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: { '@type': 'Place', name: d.locationName || d.address, address: d.address || undefined },
      organizer: { '@type': 'Organization', name: 'IMKAT Homes', url: siteUrl },
    })];
  }
  return [];
}

// Listing pages (events, projects): the captured page with the CMS entries in place of the
// WordPress list. Returns null when the CMS has nothing for that list yet (keep the captured page).
export async function listingHtml(path, site) {
  const ev = cmsTemplate(`events-template-${site}`);
  const pr = cmsTemplate(`projects-template-${site}`);
  const evId = ev.lists && ev.lists[path];
  const prId = pr.lists && pr.lists[path];
  if (!evId && !prId) return null;
  if (evId) {
    const any = await listEntries('events', site, { limit: 1 });
    if (!any.length) return null;
    const up = await upcomingEvents(site);
    const cards = up.length ? up.map(eventCard).join('') : '<p class="imk-empty">New events are coming soon.</p>';
    return readList(evId).replace('{{EVENT_CARDS}}', () => cards);
  }
  const first = await projectsPage(site, 1, '');
  if (!first.total) return null;
  return readList(prId)
    .replace('{{PROJECTS_DESKTOP}}', () => first.desktop)
    .replace('{{PROJECTS_MOBILE}}', () => first.mobile)
    .replace('{{PROJECTS_PAGES}}', String(first.totalPages))
    .replace('{{PROJECTS_TOTAL}}', String(first.total));
}

function readList(id) {
  return fs.readFileSync(path.join(process.cwd(), 'content', 'cms', 'lists', id + '.html'), 'utf8');
}
