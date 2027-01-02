import ButtonLink from '@/components/ui/ButtonLink';
import Eyebrow from '@/components/ui/Eyebrow';
import Img from '@/components/ui/Img';
import type { TeamSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Team({ section, ctx: { city, t, href } }: SectionProps<TeamSection>) {
  return (
    <section className="imk-svc-sec imk-city-team" aria-labelledby="city-trusted">
      <div className="imk-svc__inner imk-city-team__grid">
        <figure className="imk-city-team__photo">
          <Img src={section.photo.src} alt={section.photo.alt} />
          <figcaption>
            <span className="imk-svc__dot" aria-hidden="true"></span>
            {t(section.caption)}
          </figcaption>
        </figure>
        <div className="imk-city-team__copy">
          <Eyebrow>{t(section.eyebrow)}</Eyebrow>
          <h2 className="imk-svc__title" id="city-trusted">
            {city.trusted.title}
          </h2>
          <p className="imk-svc__text">{city.trusted.text}</p>
          {/* owner, 2027-01-01: the number boxes (250+, licence, 4.9) are removed; city.trusted.stats stays in the data */}
          <div className="imk-svc__ctas">
            <ButtonLink href={href(section.primary.href)}>{section.primary.label}</ButtonLink>
            <ButtonLink href={href(section.secondary.href)} variant="ghost">
              {section.secondary.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
