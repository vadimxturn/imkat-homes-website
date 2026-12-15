import Eyebrow from '@/components/ui/Eyebrow';
import Img from '@/components/ui/Img';
import type { RulesSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Rules({ section, ctx: { city, t } }: SectionProps<RulesSection>) {
  const checklist = city.rules.checklist ? section.checklist : undefined;
  return (
    <section className="imk-svc-sec" aria-labelledby="city-rules">
      <div className="imk-svc__inner imk-svc-split">
        <div className="imk-svc-split__media">
          <Img src={section.image.src} alt={section.image.alt} />
        </div>
        <div className="imk-svc-split__copy">
          <Eyebrow>{t(section.eyebrow)}</Eyebrow>
          <h2 className="imk-svc__title" id="city-rules">
            {city.rules.title}
          </h2>
          {city.rules.paragraphs.map((p) => (
            <p className="imk-svc__text" key={p}>
              {p}
            </p>
          ))}
          {checklist?.length ? (
            <ul className="imk-svc-benefits">
              {checklist.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
