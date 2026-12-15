// The office's own offer, with the estimate button
import type { OfficeSectionProps } from './context';
import type { OfficeOfferSection } from '@/types/templates';

export default function OfficeOffer({ section, ctx }: OfficeSectionProps<OfficeOfferSection>) {
  const { offer } = ctx.office;
  return (
    <section className="imk-svc-cta" aria-label={offer.eyebrow || ctx.t(section.name)}>
      <div className="imk-svc-cta__box">
        <div>
          {offer.eyebrow && <p className="imk-eyebrow">{offer.eyebrow}</p>}
          <h2 className="imk-svc-cta__title">{offer.title}</h2>
          <p>{offer.text}</p>
        </div>
        <div className="imk-svc__ctas">
          <a className="imk-svc__btn imk-svc__btn--light" href={ctx.t(section.button.href)}>
            {offer.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
