import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import mainShell from '@/content/wp/shell.json';
import renoPages from '@/content/wp/pages-reno.json';
import renoShell from '@/content/wp/shell-reno.json';
import { buildExtraPages } from '@/lib/extra';
import { listMoreCities } from '@/lib/moreCities';
import { buildRenoCities } from '@/lib/renoCities';
import { buildRenoServices } from '@/lib/renoServices';
import { buildLocalSites } from '@/lib/localSites';
import { buildLandingPages } from '@/lib/landingPages';
import renoCities from '@/content/extra/reno-cities.json';
import { describe, faqSchema, localMedia } from '@/lib/seo';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://imkatconstruction.com';

// Sacramento/Bay Area site at "/" and the Reno multisite at "/reno/"
const captured = { ...mainPages, ...renoPages };
const extra = buildExtraPages(captured);
const local = buildLocalSites(captured, mainShell);
const landing = buildLandingPages();
const rebuilt = { ...buildRenoCities(captured), ...buildRenoServices(captured, renoCities), ...local.pages, ...landing.pages }; // Nevada, local office, and ad landing pages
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

export function pageHtml(id) {
  if (id.startsWith('extra:')) return (rebuilt[id.slice(6)] || extra[id.slice(6)]).html();
  const html = fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', id + '.html'), 'utf8');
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

export function metadataFor(p, page) {
  // a few WordPress descriptions are only a label ("CALIFORNIA COST GUIDE"); use the page's own copy instead
  const own = page.description?.length >= 50 ? page.description : '';
  const description = own || (pages[p] && describe(pageHtml(pages[p].id), page.title)) || page.description || undefined;
  return {
    title: { absolute: page.title },
    description,
    alternates: { canonical: CANONICAL[p] || p },
    robots: /noindex/.test(page.robots || '') ? { index: false, follow: true } : undefined,
    openGraph: { title: page.title, description, url: p, images: page.ogImage ? [localMedia(page.ogImage)] : [] },
  };
}
