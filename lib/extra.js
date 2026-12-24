import fs from 'node:fs';
import path from 'node:path';
import extraPages from '@/content/extra/pages.json';
import { getPackagePage, packagePaths } from '@/lib/data/packagePages';
import { buildMoreCities } from '@/lib/moreCities';
import { withEventEdits } from '@/lib/data/eventEdits';
import { isClientDesign } from '@/lib/clientDesign';
import { faqSchema } from '@/lib/seo';
import { packageQuestions } from '@/lib/data/clientPackages';
import packages from '@/content/extra/packages.json';
import { withMainPhone } from '@/lib/text/phone';

// Pages that were never captured from WordPress. Each borrows header, footer and styles from a similar page ("like").
const read = (...p) => withMainPhone(fs.readFileSync(path.join(process.cwd(), 'content', ...p), 'utf8'));
const site = (p) => (p.startsWith('/reno/') ? '/reno' : '');

export function buildExtraPages(pages) {
  const out = buildMoreCities(pages);
  for (const [p, { like, file, ...meta }] of Object.entries(withMainPhone(extraPages))) {
    // the client's own design has its questions on the page, not in a widget that writes their search data: add it here
    const faq = isClientDesign(p) && read('extra', file).includes('class="imk-faq__a"');
    out[p] = { ...pages[like], schema: faq ? [faqSchema(read('extra', file))] : [], ...meta, id: `extra:${p}`, html: () => withEventEdits(`extra/${file}`, read('extra', file)) };
  }
  for (const p of packagePaths) {
    const pkg = getPackagePage(p);
    const like = pages[site(p) + '/interior/'];
    const css = site(p) ? '/wp/reno/css/f/reno-wp-content-uploads-sites-11-elementor-css-post-25011-css.css' : '/wp/css/f/wp-content-uploads-elementor-css-post-25011-css.css';
    out[p] = {
      ...like,
      id: `extra:${p}`,
      title: pkg.title,
      description: pkg.description,
      ogImage: pkg.shareImage,
      robots: 'index, follow',
      schema: [],
      css: [...like.css, css], // with the styles of the live package layout (25011)
      template: { type: 'package', path: p },
    };
    // the client's own design: his finish lists (content/extra/packages.json), not the live package layout
    if (isClientDesign(p) && packages[p]) {
      out[p].template = { type: 'packageClient', path: p };
      out[p].css = [...like.css, '/wp/css/packages.css'];
      out[p].schema = [faqSchema(packageQuestions(site(p)).items.map((q) => `<summary><span>${q.question}</span></summary><div class="imk-faq__a">${q.answerHtml}</details>`).join(''))];
    }
  }
  return out;
}
