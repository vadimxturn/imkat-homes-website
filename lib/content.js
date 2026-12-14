import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import capturedShell from '@/content/wp/shell.json';
import renoPages from '@/content/wp/pages-reno.json';
import renoShell from '@/content/wp/shell-reno.json';
import { buildExtraPages } from '@/lib/extra';
import { listMoreCities } from '@/lib/moreCities';
import { buildRenoCities } from '@/lib/renoCities';
import { buildRenoServices } from '@/lib/renoServices';
import { buildLocalSites, buildMainCopies } from '@/lib/localSites';
import { withBothAdus } from '@/lib/menu';
import { buildLandingPages } from '@/lib/landingPages';
import renoCities from '@/content/extra/reno-cities.json';
import { withEvents } from '@/lib/events';
import { describe, faqSchema, localMedia } from '@/lib/seo';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://imkatconstruction.com';

// WordPress drew /reno/project/ with the city template ("ADU builders in Project"); show the projects page there instead
renoPages['/reno/project/'] = { ...renoPages['/reno/adu-projects/'] };

// Sacramento/Bay Area site at "/" and the Reno multisite at "/reno/"
const mainShell = withBothAdus(capturedShell);
const captured = { ...mainPages, ...renoPages };
const extra = buildExtraPages(captured);
const local = buildLocalSites(captured, mainShell);
const landing = buildLandingPages();
const rebuilt = { ...buildMainCopies(captured), ...buildRenoCities(captured), ...buildRenoServices(captured, renoCities), ...local.pages, ...landing.pages }; // Nevada, local office, and ad landing pages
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
];

const renoCopy = (html) => RENO_COPY.reduce((h, [from, to]) => h.replace(from, to), html);

export function pageHtml(id) {
  if (id.startsWith('extra:')) {
    const html = (rebuilt[id.slice(6)] || extra[id.slice(6)]).html();
    return id.startsWith('extra:/reno/') ? renoCopy(html) : html;
  }
  const html = withEvents(id, fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', id + '.html'), 'utf8'));
  if (id.startsWith('reno/')) return renoCopy(html);
  return id === 'cities' ? listMoreCities(html) : html;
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
  page = { ...page, ...OWN_META[p] };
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
