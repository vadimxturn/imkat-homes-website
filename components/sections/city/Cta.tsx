import ButtonLink from '@/components/ui/ButtonLink';
import Eyebrow from '@/components/ui/Eyebrow';
import type { CtaSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Cta({ section, ctx: { city, site, t, href } }: SectionProps<CtaSection>) {
  return (
    <section className="imk-svc-cta" aria-labelledby="city-cta">
      <div className="imk-svc__inner">
        <div className="imk-svc-cta__box">
          <div>
            <Eyebrow>{t(section.eyebrow)}</Eyebrow>
            <h2 className="imk-svc-cta__title" id="city-cta">
              {city.cta.title}
            </h2>
            <p>{city.cta.text}</p>
          </div>
          <div className="imk-svc__ctas">
            <ButtonLink href={href(section.primary.href)} variant="light">
              {section.primary.label}
            </ButtonLink>
            <ButtonLink href={`tel:${site.phone.e164}`} variant="outline-light">
              {site.phone.display}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
