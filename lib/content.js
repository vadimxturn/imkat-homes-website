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
import { getEvent } from '@/lib/data/events';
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
import { eventPage, withEvents } from '@/lib/events';
import { describe, faqSchema, localMedia } from '@/lib/seo';
import { buyerMeta, buyerPage, isBuyerPage } from '@/lib/buyerPages';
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

function capturedPage(p) {
  const page = copiedPage(p, pages[p]);
  if (!page) return null;
  // city pages and the city lists are drawn by components/templates/CityTemplate.tsx: those of the live site in its
  // layouts from their data (content/city-pages/, extracted from the copies of live listed in content/wp/recaptured.json),
  // the few that are not on live with the earlier template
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
  // an event copied again from live (content/wp/recaptured.json, Rule 0) is drawn from that copy
  if (getEvent(p, page.id) && !recaptured[p]) return { ...page, template: { type: 'event', path: p } };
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
  const raw = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', id + '.html'), 'utf8');
  // a city copied from a live office site links into that site (content/wp/recaptured.json "from")
  const office = officeCopies().get(id);
  const html = withEvents(id, office ? officeLinks(raw, office) : raw);
  if (id.startsWith('reno/')) return fillReviews(renoCopy(html));
  if (id === 'home') return fillReviews(html);
  // the city list as on live when it was copied again; else with the office-site cities added
  if (id === 'cities') return recaptured['/cities/'] ? html : listMoreCities(html);
  return copiedIds().has(id) ? html : buyerPage(id, html);
}

export function pageHtml(id) {
  return eventPage(buildHtml(id), /^(extra:\/)?reno\//.test(id));
}

export function getShell() {
  return shell;
}

// Body classes shared by every page (theme + Elementor kit); page-specific ones are added per page.
export const BASE_BODY_CLASS =
  'wp-custom-logo wp-embed-responsive wp-theme-hello-elementor wp-child-theme-hello-elementor-child hello-elementor-default elementor-default elementor-template-full-width elementor-kit-6';

// Pages whose canonical points elsewhere on the live WordPress site (kept identical for SEO)
const CANONICAL = { '/project/': '/adu-projects/', '/models/': '/adu-models/', '/reno/project/': '/reno/adu-projects/', '/reno/models/': '/reno/adu-models/' };

// Pages WordPress gave the same title or description as another page: each gets its own for search results
const OWN_META = {
  '/reno/blog/': { title: 'Reno ADU Blog | Guides, Costs, Rules and Building Tips' },
  '/reno/contact-us/': { title: 'Contact IMKAT Homes | Reno ADU Builder', description: 'Contact IMKAT Homes about an ADU in Reno, Sparks or Northern Nevada. Ask a question, request an estimate, or talk through design, permits and construction.' },
  '/san-jose/contact-us/': { description: 'Contact IMKAT Homes about an ADU in San Jose. Ask a question, request an estimate, or talk through design, permits and construction with our team.' },
  '/reno/customize-adu/': { title: 'ADU 3D Design Tool | Customize Your Reno ADU Online', description: 'Design your Reno ADU in our interactive 3D tool. Try layouts, features and finishes and see your backyard home before you build.' },
  '/reno/city/': { title: 'Reno ADU Builder | Cities We Serve in Northern Nevada', description: 'IMKAT Homes designs and builds ADUs in Reno, Sparks, Carson City and nearby Northern Nevada communities. Find your city and request a free estimate.' },
  '/project/462-sqft-adu-project/': { title: '462 Sq Ft ADU Project in Citrus Heights | IMKAT Homes', description: 'A 462 sq ft Model A1 ADU that IMKAT Homes built in Citrus Heights. See photos, the floor plan it was built from, what one costs today and similar homes.' },
  '/reno/project/462-sqft-adu-project/': { title: '462 Sq Ft ADU Project in Citrus Heights | IMKAT Homes' },
  '/reno/project/ascolano-adu/': { title: 'Ascolano ADU: 952 Sq Ft ADU in Fair Oaks, CA | IMKAT Homes', description: 'Explore this 952 sq ft ADU that IMKAT Homes built in Fair Oaks, California, with a modern design, an efficient layout and high quality craftsmanship.' },
  // events that shared a title with another event (the main and Reno copies of one event, two 500 sq ft open houses)
  '/events/500-sqft-adu-in-open-house/': { title: '500 SQFT ADU Open House in Mountain House | Imkat Homes' },
  '/events/500-sqft-adu-open-house/': { title: '500 SQFT ADU Open House in Alamo | Imkat Homes' },
  '/events/adu-webinar/': { title: 'ADU Webinar | Imkat Homes' },
  '/reno/events/adu-webinar/': { title: 'ADU Webinar | Reno ADU Builder | Imkat Homes' },
  '/events/citrus-height-open-house/': { title: 'Citrus Heights ADU Open House | Imkat Homes' },
  '/reno/events/citrus-height-open-house/': { title: 'Citrus Heights ADU Open House | Reno ADU Builder | Imkat Homes' },
  '/events/san-jose-open-house/': { title: '694 ADU Open House in San Jose | Imkat Homes' },
  '/reno/events/san-jose-open-house/': { title: '694 ADU Open House in San Jose | Reno ADU Builder | Imkat Homes' },
  '/reno/events/': { description: 'Upcoming IMKAT Homes open houses, seminars and meet-and-greets. See a finished ADU in person and ask our team about building in Reno and Northern Nevada.' },
  '/how-much-does-an-adu-cost-in-california-in-2026/': { title: 'How Much Does an ADU Cost in California in 2026?' },
  '/how-much-does-it-cost-to-build-an-adu-in-california/': { title: 'How Much Does It Cost to Build an ADU in California?' },
  '/adu-interior-design-ideas-for-small-spaces-that-live-large/': { title: 'ADU Interior Design Ideas for Small Spaces That Live Large' },
  '/adu-interior-design-ideas-to-make-a-small-space-feel-bigger/': { title: 'ADU Interior Design Ideas to Make a Small Space Feel Bigger' },
  '/how-to-finance-an-adu-in-california-your-options-explained/': { title: 'How to Finance an ADU in California: Your Options' },
};
// shown when a page without its own picture is shared
const SHARE_IMAGE = 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/02/01060313/Dec-05-2024-6611-Benham-Way-8-scaled-1.jpg';

export function metadataFor(p, page) {
  page = { ...page, ...buyerMeta(page.id, page), ...OWN_META[p] };
  // a few WordPress descriptions are only a label ("CALIFORNIA COST GUIDE"); use the page's own copy instead
  const own = page.description?.length >= 50 ? page.description : '';
  // a page drawn by a template has no captured body to take a description from, unless it is a captured post or a
  // live city page (its copy from live is the source of its data)
  const captured = pages[p] && (!page.template || getCityPage(p) || (page.template.type !== 'city' && !pages[p].id.startsWith('extra:')));
  const description = own || (captured && describe(pageHtml(pages[p].id), page.title)) || page.description || undefined;
  return {
    title: { absolute: page.title },
    description,
    alternates: { canonical: CANONICAL[p] || p },
    robots: /noindex/.test(page.robots || '') ? { index: false, follow: true } : undefined,
    openGraph: { title: page.title, description, url: p, images: [localMedia(page.ogImage || SHARE_IMAGE)] },
  };
}
