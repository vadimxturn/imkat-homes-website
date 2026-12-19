import { fillReviews } from '@/lib/reviews';
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import capturedShell from '@/content/wp/shell.json';
import renoPages from '@/content/wp/pages-reno.json';
import renoShell from '@/content/wp/shell-reno.json';
import { buildExtraPages } from '@/lib/extra';
import { getCity } from '@/lib/data/cities';
import { getCityPage } from '@/lib/data/cityPages';
import { getPost } from '@/lib/data/posts';
import { getProject } from '@/lib/data/projects';
import { getEventPage } from '@/lib/data/eventPages';
import { getModel } from '@/lib/data/models';
import { modelFaqHtml } from '@/lib/data/modelFaq';
import { projectFaqHtml } from '@/lib/data/projectFaq';
import { listMoreCities } from '@/lib/moreCities';
import { buildRenoCities } from '@/lib/renoCities';
import { buildRenoServices } from '@/lib/renoServices';
import { buildRenoPosts } from '@/lib/renoPosts';
import { buildLocalSites, buildMainCopies, officeLinks } from '@/lib/localSites';
import { withBothAdus } from '@/lib/menu';
import { buildLandingPages } from '@/lib/landingPages';
import { drawnFooters } from '@/lib/data/footer';
import { drawnHeaders } from '@/lib/data/header';
import { drawnPopups } from '@/lib/data/popups';
import renoCities from '@/content/extra/reno-cities.json';
import recaptured from '@/content/wp/recaptured.json';
import { withEvents } from '@/lib/events';
import { withCardEdits, withEventEdits } from '@/lib/data/eventEdits';
import { withProjectEdits } from '@/lib/data/projectEdits';
import { describe, faqSchema, localMedia } from '@/lib/seo';
import { buyerPage, isBuyerPage } from '@/lib/buyerPages';
import { renoCopy } from '@/lib/renoCopy';

export { SITE_URL } from '@/lib/data/sites';

// WordPress drew /reno/project/ with the city template ("ADU builders in Project"); show the projects page there instead
renoPages['/reno/project/'] = { ...renoPages['/reno/adu-projects/'] };

// Sacramento/Bay Area site at "/" and the Reno multisite at "/reno/"
// the headers, footers and phone menus are drawn from their data (lib/data/header.ts, footer.ts, popups.ts); the office
// sites copy the main ones
const drawnShell = (shell, where, home) => drawnPopups(drawnHeaders(drawnFooters(shell, where), where, home), where);
const mainShell = withBothAdus(drawnShell(capturedShell, 'content/wp/shell.json'));
// the Reno header logo leads to the Reno home page, not the California one
const renoDrawn = drawnShell(renoShell, 'content/wp/shell-reno.json', '/reno/');
const captured = { ...mainPages, ...renoPages };
const extra = buildExtraPages(captured);
const local = buildLocalSites(captured, mainShell);
const landing = buildLandingPages();
const rebuilt = { ...buildMainCopies(captured), ...buildRenoCities(captured), ...buildRenoServices(captured, renoCities), ...buildRenoPosts(captured), ...local.pages, ...landing.pages }; // Nevada, local office, and ad landing pages
const pages = { ...extra, ...captured, ...rebuilt }; // a later WordPress capture of an extra page's URL wins
const shell = {
  parts: { ...mainShell.parts, ...renoDrawn.parts, ...local.parts, ...landing.parts },
  popups: { ...mainShell.popups, ...renoDrawn.popups, ...local.popups, ...landing.popups },
  bodyClass: mainShell.bodyClass,
};

// A page copied again from live whose body carries its questions' search data (the FAQ widget writes it there, as on
// live) does not get the stored FAQ data as well
function copiedPage(p, page) {
  if (!page || !recaptured[p] || !page.schema.some((s) => s.includes('"FAQPage"'))) return page;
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
  if (getCityPage(p) || (getCity(p) && !recaptured[p])) return { ...page, template: { type: 'city', path: p } };
  // placeholder FAQ data captured from WordPress: use the questions on the page instead
  if (page.schema.some((s) => s.includes('Lorem ipsum'))) {
    return { ...page, schema: page.schema.map((s) => (s.includes('Lorem ipsum') ? faqSchema(pageHtml(page.id)) : s)) };
  }
  // a page copied again from live keeps its own layout and live's own search data: no buyer sections (lib/buyerPages.js)
  if (isBuyerPage(page.id) && recaptured[p]) return page;
  if (isBuyerPage(page.id)) {
    const schema = page.schema.filter((s) => !s.includes('"FAQPage"'));
    // a model page's questions are partly its own (components/sections/model/ModelFaq.tsx)
    const faq = (getModel(p, page.id) && modelFaqHtml(p)) || pageHtml(page.id);
    return { ...page, css: [...page.css, '/wp/css/buyer.css'], schema: [...schema, faqSchema(faq)] };
  }
  return page;
}

export function getPage(p) {
  const page = capturedPage(p);
  if (!page || page.template) return page;
  // blog posts, events, models and project pages are drawn by components/templates/, when the page is the one that was read
  if (getPost(p, page.id) && !recaptured[p]) return { ...page, template: { type: 'post', path: p } };
  // the event pages of the live layout, from their data (content/event-pages/, content/event-layout/); a new event copied
  // from live is drawn from its copy until scripts/extract-event-pages.mjs has read it
  if (getEventPage(p)) return { ...page, template: { type: 'event', path: p } };
  if (getModel(p, page.id) && !recaptured[p]) return { ...page, template: { type: 'model', path: p } };
  // a project copied again from live keeps its own layout and live's own search data
  if (recaptured[p]) return page;
  const project = getProject(p, page.id);
  if (!project) return page;
  // the main site's questions are partly the project's own: the search data lists what the page shows
  const faq = project.site === 'main' && projectFaqHtml(p, (pathSet ??= new Set(Object.keys(pages))));
  const schema = faq ? [...page.schema.filter((s) => !s.includes('"FAQPage"')), faqSchema(faq)] : page.schema;
  return { ...page, schema, template: { type: 'project', path: p } };
}

export function allPaths() {
  return Object.keys(pages);
}


let pathSet;
let officeIds;
// stored file id -> office site, for pages copied from a live office site
const officeCopies = () =>
  (officeIds ??= new Map(
    Object.values(recaptured).flatMap(({ file, from }) => {
      const office = from.match(/imkatconstruction\.com\/(sacramento|san-jose|bay-area|walnut-creek)\//)?.[1];
      return office ? [[file.replace(/^content\/wp\/html\/|\.html$/g, ''), office]] : [];
    }),
  ));
let copied;
// stored file ids of the pages copied again from live
const copiedIds = () => (copied ??= new Set(Object.values(recaptured).map(({ file }) => file.replace(/^content\/wp\/html\/|\.html$/g, ''))));
function buildHtml(id) {
  if (id.startsWith('extra:')) {
    const built = rebuilt[id.slice(6)] || extra[id.slice(6)];
    if (!built?.html) throw new Error(`${id} has no captured HTML: it is drawn by a template`);
    const html = built.html();
    return id.startsWith('extra:/reno/') ? fillReviews(renoCopy(html)) : html;
  }
  // with the event and project values edited in the CMS, where they differ from the copy
  const file = `wp/html/${id}.html`;
  const raw = withProjectEdits(file, withEventEdits(file, fs.readFileSync(path.join(process.cwd(), 'content', file), 'utf8')));
  // a city copied from a live office site links into that site (content/wp/recaptured.json "from")
  const office = officeCopies().get(id);
  const html = withCardEdits(withEvents(id, office ? officeLinks(raw, office) : raw));
  if (id.startsWith('reno/')) return fillReviews(renoCopy(html));
  if (id === 'home') return fillReviews(html);
  // the city list as on live when it was copied again; else with the office-site cities added
  if (id === 'cities') return recaptured['/cities/'] ? html : listMoreCities(html);
  return copiedIds().has(id) ? html : buyerPage(id, html);
}

export function pageHtml(id) {
  return buildHtml(id);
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

export function metadataFor(p, page) {
  // titles and descriptions are the page record's own (content/wp/pages*.json, edited in the CMS): do not override them here
  // a few WordPress descriptions are only a label ("CALIFORNIA COST GUIDE"); use the page's own copy instead
  const own = page.description?.length >= 50 ? page.description : '';
  // a page drawn by a template has no captured body to take a description from, unless it is a captured post or a
  // live city page (its copy from live is the source of its data)
  const captured = pages[p] && (!page.template || getCityPage(p) || getEventPage(p) || (page.template.type !== 'city' && !pages[p].id.startsWith('extra:')));
  const description = own || (captured && describe(pageHtml(pages[p].id), page.title)) || page.description || undefined;
  return {
    title: { absolute: page.title },
    description,
    alternates: { canonical: CANONICAL[p] || p },
    robots: /noindex/.test(page.robots || '') ? { index: false, follow: true } : undefined,
    openGraph: { title: page.title, description, url: p, images: [localMedia(page.ogImage || SHARE_IMAGE)] },
  };
}
