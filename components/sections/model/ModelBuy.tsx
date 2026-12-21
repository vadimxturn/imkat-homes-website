// Main site: what the plan costs to build (with the calculator starting at it) and how it compares with the closest
// plans. Duplexes are quoted per lot: no cost block.
import CapturedHtml from '@/components/ui/CapturedHtml';
import Img from '@/components/ui/Img';
import type { ModelSectionProps } from './context';
import type { ModelBuySection } from '@/types/templates';

// the plan photos in the table are drawn 112px wide; phones take a copy for 65% of the screen
const THUMB = { width: 112, height: 76, sizes: '(max-width: 767px) 65vw, 146px' };

export default function ModelBuy({ section, ctx }: ModelSectionProps<ModelBuySection>) {
  const extras = ctx.extras;
  if (!extras) return null;
  const { cost, compare } = section;
  const col = compare.columns;
  return (
    <div className="imk-buy">
      {extras.cost && extras.calculatorHtml && (
        <section className="imk-svc-sec imk-svc-sec--cream" aria-labelledby="buy-cost">
          <div className="imk-svc__inner">
            <div className="imk-buy__head">
              <p className="imk-eyebrow">{ctx.t(cost.eyebrow)}</p>
              <h2 className="imk-svc__title" id="buy-cost">
                {ctx.t(cost.title)}
              </h2>
              <p className="imk-svc__text">{extras.cost}</p>
            </div>
            <CapturedHtml html={ctx.polish(extras.calculatorHtml)} name={`calculator of ${ctx.model.path}`} />
          </div>
        </section>
      )}
      <section className="imk-svc-sec" aria-labelledby="buy-compare">
        <div className="imk-svc__inner">
          <div className="imk-buy__head">
            <p className="imk-eyebrow">{ctx.t(compare.eyebrow)}</p>
            <h2 className="imk-svc__title" id="buy-compare">
              {ctx.t(compare.title)}
            </h2>
            <p className="imk-svc__text">{ctx.t(extras.duplex ? compare.duplexText : compare.text)}</p>
          </div>
          <div className="imk-buy-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">{col.plan}</th>
                  <th scope="col">{col.size}</th>
                  <th scope="col">{col.rooms}</th>
                  <th scope="col">{`${col.cost}*`}</th>
                  <th scope="col">{col.fees}</th>
                </tr>
              </thead>
              <tbody>
                {extras.compare.map((plan) => (
                  <tr className={plan.current ? 'is-this' : undefined} key={plan.href}>
                    <th scope="row">
                      {plan.current ? (
                        <span className="imk-buy-plan">
                          <Img src={plan.photo} alt="" {...THUMB} />
                          <span>
                            {plan.name} <small>{ctx.t(compare.current)}</small>
                          </span>
                        </span>
                      ) : (
                        <a className="imk-buy-plan" href={plan.href}>
                          <Img src={plan.photo} alt="" {...THUMB} />
                          <span>{plan.name}</span>
                        </a>
                      )}
                    </th>
                    <td data-l={col.size}>{plan.size}</td>
                    <td data-l={col.rooms}>{plan.rooms}</td>
                    <td data-l={col.cost}>{plan.cost}</td>
                    <td data-l={col.fees}>{plan.fees}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="imk-buy__note">{ctx.t(compare.note)}</p>
        </div>
      </section>
    </div>
  );
}
