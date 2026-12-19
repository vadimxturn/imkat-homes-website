// Main site: "A home like this on your lot": cost of a new one this size, the closest plan, fees and local rules
import Img from '@/components/ui/Img';
import type { ProjectSectionProps } from './context';
import type { BuildLikeSection } from '@/types/templates';

export default function BuildLike({ section, ctx }: ProjectSectionProps<BuildLikeSection>) {
  const extras = ctx.extras;
  if (!extras) return null;
  const { plan } = extras;
  return (
    <div className="imk-buy">
      <section className="imk-svc-sec imk-svc-sec--cream" aria-labelledby="buy-like">
        <div className="imk-svc__inner">
          <div className={plan ? 'imk-buy-like' : 'imk-buy-like imk-buy-like--wide'}>
            <div>
              <p className="imk-eyebrow">{ctx.t(section.eyebrow)}</p>
              <h2 className="imk-svc__title" id="buy-like">
                {ctx.t(section.title)}
              </h2>
              <dl className="imk-buy-facts">
                {extras.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd dangerouslySetInnerHTML={{ __html: fact.html }} />
                  </div>
                ))}
              </dl>
              <div className="imk-svc__ctas">
                <a className="imk-svc__btn" href={ctx.href(section.quote.href)}>
                  {ctx.t(section.quote.label)} <span aria-hidden="true">→</span>
                </a>
                {plan ? (
                  <a className="imk-svc__btn imk-svc__btn--ghost" href={plan.href}>
                    {ctx.t(section.planLink, { plan: plan.name })}
                  </a>
                ) : (
                  <a className="imk-svc__btn imk-svc__btn--ghost" href={ctx.href(section.plans.href)}>
                    {ctx.t(section.plans.label)}
                  </a>
                )}
              </div>
              {extras.priced && <p className="imk-buy__note">{ctx.t(section.note)}</p>}
            </div>
            {plan && (
              <a className="imk-buy-plan" href={plan.href}>
                {/* drawn 620px wide at most: phones take a copy for 65% of the screen */}
                <Img className="imk-buy-model" src={plan.photo} alt={`${plan.name} ADU plan`} width={620} height={413} sizes="(max-width: 767px) 65vw, 806px" />
                <span>{`${plan.name} · ${plan.size.toLocaleString('en-US')} sq ft`}</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
