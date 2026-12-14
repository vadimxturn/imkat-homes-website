import { fillReviews } from '@/lib/reviews';
import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import capturedShell from '@/content/wp/shell.json';
import renoPages from '@/content/wp/pages-reno.json';
import renoShell from '@/content/wp/shell-reno.json';
import { buildExtraPages } from '@/lib/extra';
import { cityDetails } from '@/lib/cityDetails';
import { listMoreCities } from '@/lib/moreCities';
import { buildRenoCities } from '@/lib/renoCities';
import { buildRenoServices } from '@/lib/renoServices';
import { buildRenoPosts } from '@/lib/renoPosts';
import { buildLocalSites, buildMainCopies } from '@/lib/localSites';
import { withBothAdus } from '@/lib/menu';
import { buildLandingPages } from '@/lib/landingPages';
import renoCities from '@/content/extra/reno-cities.json';
import { eventPage, withEvents } from '@/lib/events';
import { describe, faqSchema, localMedia } from '@/lib/seo';
import { buyerMeta, buyerPage, isBuyerPage } from '@/lib/buyerPages';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://imkatconstruction.com';

// WordPress drew /reno/project/ with the city template ("ADU builders in Project"); show the projects page there instead
renoPages['/reno/project/'] = { ...renoPages['/reno/adu-projects/'] };

// Sacramento/Bay Area site at "/" and the Reno multisite at "/reno/"
const mainShell = withBothAdus(capturedShell);
const captured = { ...mainPages, ...renoPages };
const extra = buildExtraPages(captured);
const local = buildLocalSites(captured, mainShell);
const landing = buildLandingPages();
const rebuilt = { ...buildMainCopies(captured), ...buildRenoCities(captured), ...buildRenoServices(captured, renoCities), ...buildRenoPosts(captured), ...local.pages, ...landing.pages }; // Nevada, local office, and ad landing pages
const pages = { ...extra, ...captured, ...rebuilt }; // a later WordPress capture of an extra page's URL wins
const shell = {
  parts: { ...mainShell.parts, ...renoShell.parts, ...local.parts, ...landing.parts },
  popups: { ...mainShell.popups, ...renoShell.popups, ...local.popups, ...landing.popups },
  bodyClass: mainShell.bodyClass,
};

export function getPage(p) {
  const page = pages[p];
  if (!page) return null;
  // placeholder FAQ data captured from WordPress: use the questions on the page instead
  if (page.schema.some((s) => s.includes('Lorem ipsum'))) {
    return { ...page, schema: page.schema.map((s) => (s.includes('Lorem ipsum') ? faqSchema(pageHtml(page.id)) : s)) };
  }
  if (isBuyerPage(page.id)) {
    const schema = page.schema.filter((s) => !s.includes('"FAQPage"'));
    return { ...page, css: [...page.css, '/wp/css/buyer.css'], schema: [...schema, faqSchema(pageHtml(page.id))] };
  }
  return page;
}

export function allPaths() {
  return Object.keys(pages);
}

// Lines in the captured Reno pages that name the wrong place or use British spelling
const RENO_COPY = [
  [/Ready to Build Your (?:Attached|Detached) ADU in Sacramento\?/g, 'Ready to Build Your Attached ADU in Reno?'],
  [/Proven expertise across Sacramento and Bay Area\./g, 'Proven experience across Northern California, now in Northern Nevada.'],
  [/Add a floor rather than a postcode\./g, 'Add a floor instead of moving.'],
  [/\bstorey\b/g, 'story'],
  [/\bstoreys\b/g, 'stories'],
  // IMKAT holds a California contractor license and none in Nevada: no line may say or suggest otherwise
  [/Licensed (?:&amp;|and) insured (?:Nevada|Reno) (?:ADU )?builders/g, '250+ ADUs built in California'],
  [/handled by licensed Nevada contractors\./g, 'managed by one project team.'],
  [/Fully licensed, bonded and insured in Nevada, with years/g, 'California license #1094866, bonded and insured, with years'],
  [/Fully Licensed, Bonded (?:&amp;|and) Insured in California/g, 'California License #1094866'],
  [/custom ADU builders, licensed in Nevada, rated/g, 'custom ADU builders, rated'],
  [/Licensed, bonded and insured in Nevada\. /g, 'California license #1094866. '],
  [/Licensed and insured in Nevada/g, 'California license #1094866'],
  [/We are licensed, bonded and insured, and building across Northern Nevada\./g, 'We hold California license #1094866 and have built 250+ ADUs.'],
  [/We’re fully licensed, bonded, and insured, giving/g, 'We hold California license #1094866 and are bonded and insured, giving'],
  [/Licensed, bonded (?:&amp;|and) insured, (?:CA|California license) #1094866/g, 'California license #1094866, bonded and insured'],
  [/Licensed, bonded,? (?:&amp;|and) insured(?=\s*<)/g, 'California license #1094866'],
  [/Backed by a fully licensed and insured team/g, 'Backed by 250+ completed ADUs'],
  [/Partner With Licensed ADU Builders/g, 'Partner With Experienced ADU Builders'],
  [/homeowners with a licensed builder\./g, 'homeowners with an experienced builder.'],
  [/Our licensed team manages/g, 'Our team manages'],
  [/Free advice from licensed ADU builders/g, 'Free advice from experienced ADU builders'],
  [/Licensed professionals handle every detail/g, 'Our team handles every detail'],
  [/Certified and bonded experts you can rely on in Northern Nevada\./g, 'California license #1094866, bonded and insured.'],
  [/Licensed crews handle every phase, with/g, 'One team handles every phase, with'],
  [/Fully certified and bonded for your peace of mind\./g, 'California license #1094866, bonded and insured.'],
  [/with licensed crews and a single/g, 'with a single'],
  [/finishing with licensed builders\./g, 'finishing with a single project manager.'],
  [/Licensed &amp; Insured (Professionals:|Experts|Team)/g, 'Experienced $1'],
  [/(<p>)Licensed(<\/p>)/g, '$1CA licensed$2'],
  [/our licensed crew/g, 'our crew'],
  [/Licensed &amp; Insured(?=<\/h3>)/g, 'Experienced Builders'],
  // the Reno office number, as in the Reno footer and on its contact page
  [/\(916\) 702-7802/g, '(775) 525-9346'],
  [/tel:\+?1?9167027802/g, 'tel:+17755259346'],
  [/300\+ Projects Completed:/g, '250+ ADUs Completed:'],
  [/California ADU Engineering Services/g, 'Reno ADU Engineering Services'],
  [/Structural (&amp;|&) Title 24 Engineering/g, 'Structural $1 Energy Code Engineering'],
  [/Title 24 energy (compliance|reports)/g, 'Energy code $1'],
  [/framing plans, Energy code reports/g, 'framing plans, energy code reports'],
  [/structural engineering, Title 24, and/g, 'structural engineering, energy code documents, and'],
  [/Serving Cities Across California/g, 'Serving Northern Nevada'],
  [/From Sacramento to San Francisco, IMKAT Homes/g, 'From Reno and Sparks to Carson City, IMKAT Homes'],
  [/<a href="\/contact\/">contact us<\/a>: we build across all of California\./g, '<a href="/reno/contact-us/">contact us</a>: we build across Northern Nevada.'],
  [/garage conversions across Sacramento and the Bay Area\./g, 'garage conversions across Reno, Sparks and Northern Nevada.'],
  [/code-approved ADUs for Sacramento homeowners/g, 'code-approved ADUs for homeowners'],
  [/Licensed (?:&amp;|&) insured Sacramento ADU builders/g, '250+ ADUs built in California'],
  [/Engineering (&amp;|&) Title 24/g, 'Engineering $1 Energy Code'],
  [/Title 24 Reports/g, 'Energy Code Reports'],
  [/Energy compliance calculations required by California law\./g, 'Energy compliance calculations required by the adopted energy code.'],
  [/energy-efficient systems, and California code compliance\./g, 'energy-efficient systems, and local code compliance.'],
  [/ready for California living\./g, 'ready for everyday living.'],
  // a Sacramento rent range on the phone version of the 2-bedroom comparison
  [/<div class="elementor-element elementor-element-(?:744bb8e4|637202b4) (?:(?!<p>)[\s\S])*<p>Sacramento monthly rent<\/p>\s*<\/div>\s*<\/div>/g, ''],
  // the home page had the attached and detached descriptions the wrong way round
  [/(Attached ADUs[\s\S]{0,200}?elementor-icon-box-description">)([^<]*)([\s\S]*?Detached ADUs[\s\S]{0,200}?elementor-icon-box-description">)([^<]*)/, (all, a, first, b, second) => (/standalone/.test(first) ? a + second + b + first : all)],
];

const renoCopy = (html) => RENO_COPY.reduce((h, [from, to]) => h.replace(from, to), html);

let pathSet;
function buildHtml(id) {
  if (id.startsWith('extra:')) {
    const html = (rebuilt[id.slice(6)] || extra[id.slice(6)]).html();
    return id.startsWith('extra:/reno/') ? fillReviews(renoCopy(html)) : html;
  }
  const html = withEvents(id, fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', id + '.html'), 'utf8'));
  if (id.startsWith('reno/')) return fillReviews(renoCopy(html));
  return id === 'cities' ? listMoreCities(html) : buyerPage(id, cityDetails(id, html), (pathSet ??= new Set(Object.keys(pages))));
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
  const description = own || (pages[p] && describe(pageHtml(pages[p].id), page.title)) || page.description || undefined;
  return {
    title: { absolute: page.title },
    description,
    alternates: { canonical: CANONICAL[p] || p },
    robots: /noindex/.test(page.robots || '') ? { index: false, follow: true } : undefined,
    openGraph: { title: page.title, description, url: p, images: [localMedia(page.ogImage || SHARE_IMAGE)] },
  };
}
