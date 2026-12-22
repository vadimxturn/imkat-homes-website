import fs from 'node:fs';
import path from 'node:path';
import WpPage from '@/components/WpPage';
import { getPage, allPaths, metadataFor, SITE_URL } from '@/lib/content';
import { getSite } from '@/lib/data/sites';
import { reviewsSection } from '@/lib/reviews';

// Garage Conversion service page (replaces the cost guide in the Services menu; the guide stays live and is linked).
export const dynamic = 'force-static';

const P = '/garage-conversion/';
const TITLE = 'Garage Conversion Contractor in Sacramento & the Bay Area | IMKAT Homes';
const DESC =
  'Turn your garage into a legal ADU, guest suite or home office. IMKAT Homes handles design, permits and construction across Sacramento and the Bay Area. Free, itemized quotes.';

const read = (f) => fs.readFileSync(path.join(process.cwd(), f), 'utf8');

function faqSchema(html) {
  const items = [...html.matchAll(/<summary><span>([^<]+)<\/span>[\s\S]*?<div class="imk-faq__a">([\s\S]*?)<\/div><\/details>/g)].map((m) => ({
    '@type': 'Question',
    name: m[1].replace(/&amp;/g, '&'),
    acceptedAnswer: { '@type': 'Answer', text: m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim() },
  }));
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items };
}

function build() {
  const base = getPage(allPaths().find((p) => p.startsWith('/garage-conversion-cost')) || '/adu-retirement/') || getPage('/adu-retirement/');
  const html = read('content/custom/garage-conversion.html')
    .replace('{{REVIEWS}}', reviewsSection)
    .replace('{{FINANCE}}', read('content/overrides/_global/finance.html').replaceAll('{{PREFIX}}', ''));
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Garage Conversion',
    serviceType: 'Garage conversion and garage-to-ADU construction',
    url: SITE_URL + P,
    areaServed: ['Sacramento, CA', 'San Francisco Bay Area, CA'],
    provider: { '@type': 'HomeAndConstructionBusiness', name: 'IMKAT Homes', telephone: getSite('main').phone.schema, url: SITE_URL + '/' },
  };
  const page = {
    ...base,
    title: TITLE,
    description: DESC,
    robots: 'index, follow',
    bodyClass: (base.bodyClass || '').replace(/page-id-\d+/, 'page-id-garage-conversion'),
    schema: [JSON.stringify(service), JSON.stringify(faqSchema(html))],
  };
  return { page, html };
}

export function generateMetadata() {
  return metadataFor(P, build().page);
}

export default function GarageConversion() {
  const { page, html } = build();
  return <WpPage page={page} html={html} />;
}
