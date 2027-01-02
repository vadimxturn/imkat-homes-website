import { fillReviews } from '@/lib/reviews';
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import capturedShell from '@/content/wp/shell.json';
import renoPages from '@/content/wp/pages-reno.json';
import renoShell from '@/content/wp/shell-reno.json';
import mainMenus from '@/content/settings/menus.json';
import renoMenus from '@/content/settings/menus-reno.json';
import { buildExtraPages } from '@/lib/extra';
import { getCity } from '@/lib/data/cities';
import { getCityPage } from '@/lib/data/cityPages';
import { getPost } from '@/lib/data/posts';
import { withPostRecord } from '@/lib/data/postEdits';
import { getProject } from '@/lib/data/projects';
import { projectValues } from '@/lib/data/projectEdits';
import { text as escape } from '@/lib/html/eventFields.mjs';
import { getEventPage } from '@/lib/data/eventPages';
import { getClientEvent } from '@/lib/data/clientEvents';
import { getLivePage } from '@/lib/data/livePages';
import { getModel } from '@/lib/data/models';
import { listMoreCities } from '@/lib/moreCities';
import { buildRenoCities } from '@/lib/renoCities';
import { buildRenoServices } from '@/lib/renoServices';
import { buildNewPosts, buildOfficePosts, buildRenoPosts } from '@/lib/renoPosts';
import { buildLocalSites, buildMainCopies, officeLinks, officeLocalizer, officeOf } from '@/lib/localSites';
import { newCityPath, regionCity, regionCities, withRegionLinks } from '@/lib/regions.mjs';
import { withBothAdus } from '@/lib/menu';
import { menuEdits, writeMenus } from '@/lib/html/menuFields.mjs';
import { buildLandingPages } from '@/lib/landingPages';
import { drawnFooters } from '@/lib/data/footer';
import { drawnHeaders } from '@/lib/data/header';
import { withModelLinks, drawnPopups } from '@/lib/data/popups';
import renoCities from '@/content/extra/reno-cities.json';
import recaptured from '@/content/wp/recaptured.json';
import { isClientDesign, liveCopy } from '@/lib/clientDesign';
import { modelExtras, projectExtras } from '@/lib/buyerPages';
import { getFaq } from '@/lib/data/faq';
import { getSite } from '@/lib/data/sites';
import { withEvents } from '@/lib/events';
import { withCardEdits, withEventEdits } from '@/lib/data/eventEdits';
import { buildNewPages } from '@/lib/data/newEntries';
import { describe, faqSchema, localMedia } from '@/lib/seo';
import { renoCopy } from '@/lib/renoCopy';
import { takenOff } from '@/lib/takenOff.mjs';
import { withMainPhone } from '@/lib/text/phone';

export { SITE_URL } from '@/lib/data/sites';

// WordPress drew /reno/project/ with the city template ("ADU builders in Project"); show the projects page there instead
renoPages['/reno/project/'] = { ...renoPages['/reno/adu-projects/'] };

// Sacramento/Bay Area site at "/" and the Reno multisite at "/reno/"
// the headers, footers and phone menus are drawn from their data (lib/data/header.ts, footer.ts, popups.ts); the office
// sites copy the main ones
const drawnShell = (shell, where, home) => drawnPopups(drawnHeaders(drawnFooters(shell, where), where, home), where);
const mainDrawn = withBothAdus(drawnShell(withMainPhone(capturedShell), 'content/wp/shell.json'));
// the Reno header logo leads to the Reno home page, not the California one
const renoDrawn = drawnShell(withMainPhone(renoShell), 'content/wp/shell-reno.json', '/reno/');
const captured = withMainPhone({ ...mainPages, ...renoPages });
const extra = buildExtraPages(captured);
// the texts and addresses changed in the menus' data files (lib/html/menuFields.mjs). An office site shows the main
// menus with its own phone and links: an edit reaches it where it shows the value that the edit replaces
const mainEdits = menuEdits(mainDrawn, '', withMainPhone(mainMenus), 'content/settings/menus.json');
const mainShell = writeMenus(mainDrawn, '', mainEdits);
const renoEdited = writeMenus(renoDrawn, 'reno:', menuEdits(renoDrawn, 'reno:', withMainPhone(renoMenus), 'content/settings/menus-reno.json'));
const landing = buildLandingPages();
// office thank-you pages (content/franchises/*.json "/<office>/thank-you/") copy the main one from the landing pages
const localBuilt = buildLocalSites({ ...captured, '/thank-you/': landing.pages['/thank-you/'] }, mainDrawn);
const local = Object.keys(localBuilt.parts).filter((id) => id.endsWith(':h959')).map((id) => id.split(':')[0])
  .reduce((all, office) => writeMenus(all, `${office}:`, mainEdits, officeLocalizer(office).localize), localBuilt);
// Reno's thank-you page, as on live (/reno/thank-you/): the main one in the Reno header, footer and phone
const renoThanks = (() => {
  const main = landing.pages['/thank-you/'];
  const reno = captured['/reno/'];
  const { localize } = officeLocalizer('reno');
  return {
    '/reno/thank-you/': { ...main, id: 'extra:/reno/thank-you/', site: 'reno', title: 'Thank You | Reno ADU Builder | Imkat Homes', header: reno.header, footer: reno.footer, popups: reno.popups, html: () => localize(main.html()) },
  };
})();
const rebuilt = { ...buildMainCopies(captured), ...buildRenoCities(captured), ...buildRenoServices(captured, renoCities), ...buildRenoPosts(captured), ...buildNewPosts(captured), ...buildOfficePosts(captured), ...local.pages, ...landing.pages, ...renoThanks }; // Nevada, local office, and ad landing pages
const pages = { ...extra, ...captured, ...rebuilt }; // a later WordPress capture of an extra page's URL wins
// projects and events made in the CMS
for (const [p, page] of Object.entries(buildNewPages())) {
  if (pages[p]) throw new Error(`${p}: made in the CMS (content/project-pages/ or content/event-pages/), but the site already has this page`);
  pages[p] = page;
}
// the projects, events and posts taken off the website in the CMS
for (const p of takenOff.keys()) delete pages[p];
// links to a city page lead to its address on its office's site (lib/regions.mjs)
const linked = (parts) => Object.fromEntries(Object.entries(parts).map(([id, html]) => [id, withRegionLinks(html)]));
const shell = {
  parts: linked({ ...mainShell.parts, ...renoEdited.parts, ...local.parts, ...landing.parts }),
  // "All ADU Models" link on top of the phone menu models group (owner, 2027-01-01), after the menu edits have been checked
  popups: linked(Object.fromEntries(Object.entries({ ...mainShell.popups, ...renoEdited.popups, ...local.popups, ...landing.popups }).map(([k, v]) => [k, withModelLinks(v)]))),
  bodyClass: mainShell.bodyClass,
};
for (const c of regionCities) {
  if (!pages[c.from]) throw new Error(`content/city-regions.json: no city page at ${c.from}`);
  if (pages[c.path]) throw new Error(`content/city-regions.json: ${c.path} is already a page of the site`);
}

// A page copied again from live whose body carries its questions' search data (the FAQ widget writes it there, as on
// live) does not get the stored FAQ data as well
function copiedPage(p, page) {
  if (!page || !liveCopy(p) || !page.schema.some((s) => s.includes('"FAQPage"'))) return page;
  if (!/"@type":"FAQPage"/.test(pageHtml(page.id))) return page;
  return { ...page, schema: page.schema.filter((s) => !s.includes('"FAQPage"')) };
}

// pages the owner asked to keep in the December design rather than as copies of live (HANDOFF, December 18)
const OWNER_DESIGN = new Set(['/cities/']);

function capturedPage(p) {
  const page = copiedPage(p, pages[p]);
  if (!page) return null;
  // city pages and the city lists are drawn by components/templates/CityTemplate.tsx: those of the live site in its
  // layouts from their data (content/city-pages/, extracted from the copies of live listed in content/wp/recaptured.json),
  // the few that are not on live with the earlier template
  // owner, 2026-12-18: /cities/ keeps the December design (content/wp/html/cities.html, tools/cities_list.py), not the copy of live
  if (OWNER_DESIGN.has(p)) return page;
  // the client's own design (content/client-design.json): his city template, or his stored page for a city list
  if ((getCityPage(p) && !isClientDesign(p)) || (getCity(p) && !liveCopy(p))) return { ...page, template: { type: 'city', path: p } };
  // placeholder FAQ data captured from WordPress: use the questions on the page instead
  if (page.schema.some((s) => s.includes('Lorem ipsum'))) {
    return { ...page, schema: page.schema.map((s) => (s.includes('Lorem ipsum') ? faqSchema(pageHtml(page.id)) : s)) };
  }
  return page;
}

// Common questions changed in the CMS (content/faq/): the stored search data still lists the old ones
function withFaqData(page, set) {
  const faq = getFaq(set, getSite(page.template.path.startsWith('/reno/') ? 'reno' : 'main'));
  return faq.edited && page.schema.some((s) => s.includes('"FAQPage"')) ? { ...page, schema: [...page.schema.filter((s) => !s.includes('"FAQPage"')), faq.schema] } : page;
}

// A city page at its office site's address (owner, 2026-12-23): the page of its old address, with the office's header,
// footer, popups and phone, and links to the other cities' new addresses
const RENO_SHELL = renoPages['/reno/cities/'] || renoPages['/reno/'];
function regionalPage(c) {
  const page = pageAt(c.from);
  if (!page) return page;
  const schema = page.schema.map(withRegionLinks);
  if (c.office === 'reno') {
    if (page.site === 'reno') return { ...page, schema };
    // a California town the Reno office serves (Lake Tahoe): the Reno site's header, footer and popups
    const local = officeLocalizer('reno').localize;
    return { ...page, description: page.description && local(page.description), schema: schema.map(local), site: 'reno', header: RENO_SHELL.header, footer: RENO_SHELL.footer, popups: RENO_SHELL.popups, office: 'reno' };
  }
  const key = (id) => (shell.parts[`${c.office}:${id}`] || shell.popups[`${c.office}:${id}`] ? `${c.office}:${id}` : id);
  // the office's phone number in the description and the structured data too
  const local = officeLocalizer(c.office)?.localize ?? ((t) => t);
  const description = page.description && local(page.description);
  return { ...page, description, schema: schema.map(local), header: key(page.header), footer: key(page.footer), popups: (page.popups || []).map(key), office: c.office };
}

export function getPage(p) {
  const moved = regionCity(p);
  if (moved) return regionalPage(moved);
  if (newCityPath(p)) return undefined; // the old address of a moved city: redirected
  return pageAt(p);
}

function pageAt(p) {
  const page = capturedPage(p);
  if (!page || page.template) return page;
  const live = getLivePage(p);
  if (live) {
    const drawn = { ...page, template: { type: 'live', path: p } };
    // questions changed in the CMS (cms/src/contentTypes/sitePages.ts): the search data lists the ones the page shows
    if (!live.faqEdited || !live.sections.faq?.items) return drawn;
    const html = live.sections.faq.items.map((q) => `<summary><span>${q.question}</span></summary><div class="imk-faq__a">${q.answerHtml}</details>`).join('');
    return { ...drawn, schema: [...page.schema.filter((s) => !s.includes('"FAQPage"')), faqSchema(html)] };
  }
  // blog posts, events, models and project pages are drawn by components/templates/, when the page is the one that was read
  if (getPost(p, page.id) && !recaptured[p]) return { ...withPostRecord(p, page), template: { type: 'post', path: p } };
  // the event pages of the live layout, from their data (content/event-pages/, content/event-layout/); a new event copied
  // from live is drawn from its copy until scripts/extract-event-pages.mjs has read it
  if (getEventPage(p) && !isClientDesign(p)) return { ...page, template: { type: 'event', path: p } };
  // the others are in the client's own design, as are the events made in the CMS
  if (getClientEvent(p)) return withFaqData({ ...page, template: { type: 'eventClient', path: p } }, p.startsWith('/reno/') ? 'events-reno' : 'common');
  if (getModel(p, page.id)) {
    const model = { ...page, template: { type: 'model', path: p } };
    const extras = isClientDesign(p) && !p.startsWith('/reno/') && modelExtras(p);
    if (!extras) return withFaqData(model, p.startsWith('/reno/') ? 'reno' : 'common');
    // the client's design: his cost and compare styles, and search data for the questions it shows (ModelFaq.tsx)
    const asked = [...extras.faq.map((q) => [q.question, q.answerHtml]), ...getFaq('common', getSite('main')).questions.map((q) => [q.question, q.answer])];
    const html = asked.map(([q, a]) => `<summary><span>${q}</span></summary><div class="imk-faq__a">${a}</details>`).join('');
    return { ...model, css: [...page.css, '/wp/css/buyer.css'], schema: [...page.schema.filter((s) => !s.includes('"FAQPage"')), faqSchema(html)] };
  }
  if (getProject(p, page.id)) {
    const project = { ...page, template: { type: 'project', path: p } };
    const extras = isClientDesign(p) && !p.startsWith('/reno/') && projectExtras(p, new Set(allPaths()));
    if (!extras) return withFaqData(project, 'common');
    // the client's design: his "home like this" styles, and search data for the questions it shows (ProjectFaq.tsx)
    const asked = [...extras.faq.map((q) => [q.question, q.answerHtml]), ...getFaq('common', getSite('main')).questions.map((q) => [q.question, q.answer])];
    const html = asked.map(([q, a]) => `<summary><span>${q}</span></summary><div class="imk-faq__a">${a}</details>`).join('');
    return { ...project, css: [...page.css, '/wp/css/buyer.css'], schema: [...page.schema.filter((s) => !s.includes('"FAQPage"')), faqSchema(html)] };
  }
  return page;
}

let paths;
/** @returns {string[]} */
export function allPaths() {
  return (paths ??= [...Object.keys(pages).filter((p) => !newCityPath(p)), ...regionCities.map((c) => c.path)]);
}


let officeIds;
// stored file id -> office site, for pages copied from a live office site
const officeCopies = () =>
  (officeIds ??= new Map(
    Object.values(recaptured).flatMap(({ file, from }) => {
      const office = officeOf(from);
      return office ? [[file.replace(/^content\/wp\/html\/|\.html$/g, ''), office]] : [];
    }),
  ));
export function pageHtml(id) {
  if (id.startsWith('new:')) throw new Error(`${id} has no captured HTML: it is drawn by a template`);
  if (id.startsWith('extra:')) {
    const built = rebuilt[id.slice(6)] || extra[id.slice(6)];
    if (!built?.html) throw new Error(`${id} has no captured HTML: it is drawn by a template`);
    const html = built.html();
    return id.startsWith('extra:/reno/') ? fillReviews(renoCopy(html)) : html;
  }
  // with the event values edited in the CMS, where they differ from the copy
  const file = `wp/html/${id}.html`;
  const raw = withEventEdits(file, withMainPhone(fs.readFileSync(path.join(process.cwd(), 'content', file), 'utf8')));
  // a city copied from a live office site links into that site (content/wp/recaptured.json "from")
  const office = officeCopies().get(id);
  const html = withCardEdits(withEvents(id, office ? officeLinks(raw, office) : raw));
  if (id.startsWith('reno/')) return fillReviews(renoCopy(html));
  if (id === 'home') return fillReviews(html);
  // the city list as on live when it was copied again; else with the office-site cities added
  if (id === 'cities') return recaptured['/cities/'] ? html : listMoreCities(html);
  return html;
}


export function getShell() {
  return shell;
}

// Body classes shared by every page (theme + Elementor kit); page-specific ones are added per page.
export const BASE_BODY_CLASS =
  'wp-custom-logo wp-embed-responsive wp-theme-hello-elementor wp-child-theme-hello-elementor-child hello-elementor-default elementor-default elementor-template-full-width elementor-kit-6';

// Pages whose canonical points elsewhere on the live WordPress site (kept identical for SEO)
const CANONICAL = { '/project/': '/adu-projects/', '/models/': '/adu-models/', '/reno/project/': '/reno/adu-projects/', '/reno/models/': '/reno/adu-models/' };

// shown when a page without its own picture is shared
const SHARE_IMAGE = 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/02/01060313/Dec-05-2024-6611-Benham-Way-8-scaled-1.jpg';

// The text a page's description is made from when WordPress has none that can be used
function ownText(p, page) {
  const type = page.template?.type;
  if (type === 'post') return getPost(p).bodyHtml;
  if (type === 'project') {
    const { details, highlightText } = projectValues(p);
    const html = `<div data-id="86b0435">${escape(details)}</div><p>${escape(highlightText)}</p>`;
    return p.startsWith('/reno/') ? renoCopy(html) : html;
  }
  if (type === 'model') return getModel(p).introHtml;
  return pageHtml(pages[p].id);
}

export function metadataFor(p, page) {
  // a moved city page: its data is at its old address (lib/regions.mjs); the address it is shown at stays p
  const at = regionCity(p)?.from || p;
  // titles and descriptions are the page record's own (content/wp/pages*.json, edited in the CMS): do not override them here
  // a few WordPress descriptions are only a label ("CALIFORNIA COST GUIDE"); use the page's own copy instead
  const own = page.description?.length >= 50 ? page.description : '';
  // a page drawn by a template has no captured body to take a description from, unless it is a captured post or a
  // live city page (its copy from live is the source of its data)
  const captured = pages[at] && (!page.template || (getCityPage(at) && !isClientDesign(at)) || (getEventPage(at) && !isClientDesign(at)) || page.template.type === 'live' || (page.template.type !== 'city' && !pages[at].id.startsWith('extra:')));
  const description = own || (captured && describe(ownText(at, page), page.title)) || page.description || undefined;
  return {
    title: { absolute: page.title },
    description,
    alternates: { canonical: CANONICAL[p] || p },
    robots: /noindex/.test(page.robots || '') ? { index: false, follow: true } : undefined,
    openGraph: { title: page.title, description, url: p, images: [localMedia(page.ogImage || SHARE_IMAGE)] },
  };
}
