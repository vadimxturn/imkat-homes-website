import fs from 'node:fs';
import path from 'node:path';
import mainPages from '@/content/wp/pages.json';
import mainShell from '@/content/wp/shell.json';
import renoPages from '@/content/wp/pages-reno.json';
import renoShell from '@/content/wp/shell-reno.json';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://imkatconstruction.com';

// Sacramento/Bay Area site at "/" and the Reno multisite at "/reno/"
const pages = { ...mainPages, ...renoPages };
const shell = {
  parts: { ...mainShell.parts, ...renoShell.parts },
  popups: { ...mainShell.popups, ...renoShell.popups },
  bodyClass: mainShell.bodyClass,
};

export function getPage(p) {
  return pages[p] || null;
}

export function allPaths() {
  return Object.keys(pages);
}

export function pageHtml(id) {
  return fs.readFileSync(path.join(process.cwd(), 'content', 'wp', 'html', id + '.html'), 'utf8');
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
  return {
    title: { absolute: page.title },
    description: page.description || undefined,
    alternates: { canonical: CANONICAL[p] || p },
    robots: /noindex/.test(page.robots || '') ? { index: false, follow: true } : undefined,
    openGraph: { title: page.title, description: page.description || undefined, url: p, images: page.ogImage ? [page.ogImage] : [] },
  };
}
