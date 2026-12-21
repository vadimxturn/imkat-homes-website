import ButtonLink from '@/components/ui/ButtonLink';
import Eyebrow from '@/components/ui/Eyebrow';
import Img from '@/components/ui/Img';
import type { ReasonsSection } from '@/types/templates';
import type { SectionProps } from './context';

// "Why Build Now" on every city page (owner, 2026-12-21: redesign). The main photo with a second one over its corner,
// then the city's own words and four reasons. Styles: custom.css ("City reasons").
const REASONS: [string, string, string][] = [
  ['space', 'More living space', 'A full home in your backyard, without moving.'],
  ['income', 'Rental income', 'Rent it out and let it help pay for itself.'],
  ['value', 'Higher property value', 'A permitted ADU adds lasting value to your lot.'],
  ['family', 'Family close by', 'Room for parents or grown kids, with privacy for everyone.'],
];

export default function Reasons({ section, ctx: { city, t, href } }: SectionProps<ReasonsSection>) {
  const [main, second] = section.images;
  return (
    <section className="imk-svc-sec imk-svc-sec--cream imk-why" aria-labelledby="city-reasons">
      <div className="imk-svc__inner imk-why__grid">
        <div className="imk-why__media">
          {main && <Img className="imk-why__main" src={main} alt="" />}
          {second && <Img className="imk-why__second" src={second} alt="" />}
          <p className="imk-why__badge">
            <strong>250+</strong>
            <span>ADUs built</span>
          </p>
        </div>
        <div className="imk-why__copy">
          <Eyebrow>{t(section.eyebrow)}</Eyebrow>
          <h2 className="imk-svc__title" id="city-reasons">
            {city.reasons.title}
          </h2>
          {city.reasons.paragraphs.map((p) => (
            <p className="imk-svc__text" key={p}>
              {p}
            </p>
          ))}
          <ul className="imk-why__list">
            {REASONS.map(([icon, title, text]) => (
              <li key={icon} className={`imk-why__item imk-why__item--${icon}`}>
                <span className="imk-why__icon" aria-hidden="true" />
                <div>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </ul>
          <ButtonLink href={href(section.button.href)}>{section.button.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
