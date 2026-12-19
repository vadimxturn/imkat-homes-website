// Interior design package pages (/packages/package-1..4/ and the Reno copies), on the shared .imk-svc page system.
// Content lives in content/extra/packages.json.

const QUOTE = '#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const finish = ({ label, value, images }) => `<li class="imk-pk-item">
<div class="imk-pk-item__photos">${images.map((src) => `<img src="${src}" alt="${esc(`${label}: ${value}`)}" loading="lazy">`).join('')}</div>
<h3>${esc(label)}</h3><p>${esc(value)}</p>
</li>`;

const section = ({ title, items }, i) => `<section class="imk-svc-sec${i % 2 ? '' : ' imk-svc-sec--cream'}" aria-labelledby="pk-sec-${i}">
<div class="imk-svc__inner">
<h2 class="imk-svc__title imk-pk-title" id="pk-sec-${i}">${esc(title)}</h2>
<ul class="imk-pk-grid">${items.map(finish).join('')}</ul>
</div>
</section>`;

/** @param others the same site's packages as [path, package] pairs; faq/reviews are ready-made site sections */
export function renderPackage(pkg, path, others, { faq, reviews }) {
  const base = path.startsWith('/reno/') ? '/reno' : '';
  return `<div class="elementor imk-svc" data-elementor-type="wp-page">
<section class="imk-svc-hero" aria-labelledby="pk-title">
<div class="imk-svc__inner imk-svc-hero__inner">
<div class="imk-svc-hero__copy">
<p class="imk-eyebrow">Interior Design Package ${pkg.n}</p>
<h1 class="imk-svc-hero__title" id="pk-title">${esc(pkg.name)}</h1>
<p class="imk-svc-hero__text">${esc(pkg.overview)}</p>
<div class="imk-svc__ctas">
<a class="imk-svc__btn" href="${QUOTE}">Book a Free Consultation <span aria-hidden="true">→</span></a>
<a class="imk-svc__btn imk-svc__btn--ghost" href="${base}/interior/">All Packages</a>
</div>
</div>
<div class="imk-svc-hero__media"><img class="imk-pk-hero" src="${pkg.photo}" alt="${esc(pkg.name)} ADU interior" fetchpriority="high"></div>
</div>
</section>
${pkg.sections.map(section).join('\n')}
<section class="imk-svc-sec imk-svc-sec--cream" aria-labelledby="pk-more">
<div class="imk-svc__inner">
<h2 class="imk-svc__title imk-pk-title" id="pk-more">Other Packages</h2>
<ul class="imk-pk-grid imk-pk-grid--more">${others
    .filter(([p]) => p !== path)
    .map(([p, o]) => `<li class="imk-pk-item"><a href="${p}"><div class="imk-pk-item__photos"><img src="${o.photo}" alt="" loading="lazy"></div><h3>${esc(o.name)}</h3><p>${esc(o.summary)}</p></a></li>`)
    .join('')}</ul>
</div>
</section>
${reviews}
${faq}
</div>`;
}
