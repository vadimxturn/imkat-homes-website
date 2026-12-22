// An interior package's page (/packages/…/, /reno/packages/…/) in the client's own design, on the shared .imk-svc page
// system: opening, finishes with their photos, the other packages, reviews, questions. The live layout is PackageTemplate.tsx.
import FaqSection from '@/components/sections/shared/FaqSection';
import ReviewsWall from '@/components/sections/shared/ReviewsWall';
import ButtonLink from '@/components/ui/ButtonLink';
import { getClientPackage, otherPackages, packageQuestions } from '@/lib/data/clientPackages';
import { getSite, siteOf } from '@/lib/data/sites';
import * as draw from '@/lib/render/cityWidgets';
import { siteHref } from '@/lib/render/links';
import { tagProps } from '@/lib/render/outer';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import type { Photo as PhotoData } from '@/types/cityPageWidgets';

const REVIEWS = 'With hundreds of successful ADU projects completed, we’re proud to be one of the most trusted ADU builders across California. See what real homeowners have to say about working with our team.';

export default function ClientPackageTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const pkg = getClientPackage(path);
  if (!pkg) throw new Error(`ClientPackageTemplate: no package at ${path}`);
  const site = getSite(siteOf(path));
  const reno = site.id === 'reno';
  const polish = (html: string, eager = 0) => polishHtml(reno ? renoCopy(html) : html, { site: site.id, wpBase, reno, eager });
  const Photo = ({ d, eager = 0 }: { d: PhotoData; eager?: number }) => <img {...tagProps(polish(draw.photo(d), eager), `photo ${d.src}`)} />;
  const faq = packageQuestions(site.basePath);
  return (
    <div className="elementor imk-svc" data-elementor-type="wp-page">
      <section aria-labelledby="pk-title" className="imk-svc-hero">
        <div className="imk-svc__inner imk-svc-hero__inner">
          <div className="imk-svc-hero__copy">
            <p className="imk-eyebrow">{`Interior Design Package ${pkg.n}`}</p>
            <h1 className="imk-svc-hero__title" id="pk-title">
              {pkg.name}
            </h1>
            <p className="imk-svc-hero__text">{pkg.overview}</p>
            <div className="imk-svc__ctas">
              <ButtonLink href={site.quoteHref}>Book a Free Consultation</ButtonLink>
              <ButtonLink href={`${site.basePath}/interior/`} variant="ghost">
                All Packages
              </ButtonLink>
            </div>
          </div>
          <div className="imk-svc-hero__media">
            <Photo d={{ src: pkg.photo, alt: `${pkg.name} ADU interior`, className: 'imk-pk-hero', fetchpriority: 'high' }} eager={1} />
          </div>
        </div>
      </section>
      {pkg.sections.map(({ title, items }, i) => (
        <section aria-labelledby={`pk-sec-${i}`} className={`imk-svc-sec${i % 2 ? '' : ' imk-svc-sec--cream'}`} key={title}>
          <div className="imk-svc__inner">
            <h2 className="imk-svc__title imk-pk-title" id={`pk-sec-${i}`}>
              {title}
            </h2>
            <ul className="imk-pk-grid">
              {items.map(({ label, value, images }) => (
                <li className="imk-pk-item" key={label}>
                  <div className="imk-pk-item__photos">
                    {images.map((src) => (
                      <Photo d={{ src, alt: `${label}: ${value}`, loading: 'lazy' }} key={src} />
                    ))}
                  </div>
                  <h3>{label}</h3>
                  <p>{value}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <section aria-labelledby="pk-more" className="imk-svc-sec imk-svc-sec--cream">
        <div className="imk-svc__inner">
          <h2 className="imk-svc__title imk-pk-title" id="pk-more">
            Other Packages
          </h2>
          <ul className="imk-pk-grid imk-pk-grid--more">
            {otherPackages(path).map(([href, other]) => (
              <li className="imk-pk-item" key={href}>
                <a href={href}>
                  <div className="imk-pk-item__photos">
                    <Photo d={{ src: other.photo, alt: '', loading: 'lazy' }} />
                  </div>
                  <h3>{other.name}</h3>
                  <p>{other.summary}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ReviewsWall text={reno ? renoCopy(REVIEWS) : REVIEWS} polish={(html) => polish(html)} />
      <FaqSection answer="html" head={faq.head} href={(href) => siteHref(site, href)} items={faq.items} polish={(html) => polish(html)} t={(text) => text} />
    </div>
  );
}
