import ButtonLink from '@/components/ui/ButtonLink';
import Eyebrow from '@/components/ui/Eyebrow';
import Img from '@/components/ui/Img';
import type { HeroSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Hero({ section, ctx: { city, t, href } }: SectionProps<HeroSection>) {
  return (
    <section className="imk-svc-hero imk-city-hero" aria-labelledby="city-title">
      <div className="imk-svc__inner imk-svc-hero__inner">
        <div className="imk-svc-hero__copy">
          <Eyebrow>{t(section.eyebrow)}</Eyebrow>
          <h1 className="imk-svc-hero__title" id="city-title">
            {city.hero.title}
          </h1>
          <p className="imk-svc-hero__text">{city.hero.intro}</p>
          <div className="imk-svc__ctas">
            <ButtonLink href={href(section.primary.href)}>{section.primary.label}</ButtonLink>
            <ButtonLink href={href(section.secondary.href)} variant="ghost">
              {section.secondary.label}
            </ButtonLink>
          </div>
          <ul className="imk-svc-checks imk-svc-checks--hero">
            {city.hero.checks.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </div>
        <div className="imk-svc-hero__media">
          <Img src={city.hero.image.src} alt={city.hero.image.alt} priority />
          <div className="imk-svc-hero__chip">
            <span className="imk-svc__dot" aria-hidden="true"></span>
            {t(section.chip)}
          </div>
        </div>
      </div>
    </section>
  );
}
