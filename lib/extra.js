import fs from 'node:fs';
import path from 'node:path';
import extraPages from '@/content/extra/pages.json';
import packages from '@/content/extra/packages.json';
import { renderPackage } from '@/lib/packages';
import { buildMoreCities } from '@/lib/moreCities';
import { withEventEdits } from '@/lib/data/eventEdits';
import recaptured from '@/content/wp/recaptured.json';

// Pages that were never captured from WordPress. Each borrows header, footer and styles from a similar page ("like").
const read = (...p) => fs.readFileSync(path.join(process.cwd(), 'content', ...p), 'utf8');
const site = (p) => (p.startsWith('/reno/') ? '/reno' : '');

export function buildExtraPages(pages) {
  const out = buildMoreCities(pages);
  for (const [p, { like, file, ...meta }] of Object.entries(extraPages)) {
    out[p] = { ...pages[like], schema: [], ...meta, id: `extra:${p}`, html: () => withEventEdits(`extra/${file}`, read('extra', file)) };
  }
  for (const [p, pkg] of Object.entries(packages)) {
    const like = pages[site(p) + '/interior/'];
    const copy = recaptured[p]?.file;
    if (copy) {
      // the live package page (template 25011), copied by tools/recapture.py, with that template's CSS
      const template = site(p) ? '/wp/reno/css/f/reno-wp-content-uploads-sites-11-elementor-css-post-25011-css.css' : '/wp/css/f/wp-content-uploads-elementor-css-post-25011-css.css';
      out[p] = {
        ...like,
        id: `extra:${p}`,
        title: pkg.title,
        description: pkg.description,
        ogImage: pkg.photo,
        robots: 'index, follow',
        schema: [],
        css: [...like.css, template],
        html: () => read(...copy.split('/').slice(1)),
      };
      continue;
    }
    out[p] = {
      ...like,
      id: `extra:${p}`,
      title: pkg.title,
      description: pkg.description,
      ogImage: pkg.photo,
      robots: 'index, follow',
      schema: [],
      css: [...like.css, '/wp/css/packages.css'],
      html: () => {
        const interior = read('wp', 'html', like.id + '.html');
        return renderPackage(pkg, p, Object.entries(packages).filter(([o]) => site(o) === site(p)), {
          faq: interior.match(/<section class="imk-faq">[\s\S]*?<\/section>/)?.[0] || '',
          reviews: read('overrides', '_global', 'reviews.html'),
        });
      },
    };
  }
  return out;
}
