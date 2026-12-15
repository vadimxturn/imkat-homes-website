import ButtonLink from '@/components/ui/ButtonLink';
import Eyebrow from '@/components/ui/Eyebrow';
import Img from '@/components/ui/Img';
import type { ReasonsSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Reasons({ section, ctx: { city, t, href } }: SectionProps<ReasonsSection>) {
  const [main, ...more] = section.images;
  return (
    <section className="imk-svc-sec imk-svc-sec--cream" aria-labelledby="city-reasons">
      <div className="imk-svc__inner imk-svc-split">
        <div className="imk-city-trio">
          {main && <Img className="imk-city-trio__main" src={main} alt="" />}
          {more.map((src) => (
            <Img key={src} src={src} alt="" />
          ))}
        </div>
        <div className="imk-svc-split__copy">
          <Eyebrow>{t(section.eyebrow)}</Eyebrow>
          <h2 className="imk-svc__title" id="city-reasons">
            {city.reasons.title}
          </h2>
          {city.reasons.paragraphs.map((p) => (
            <p className="imk-svc__text" key={p}>
              {p}
            </p>
          ))}
          <ButtonLink href={href(section.button.href)}>{section.button.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
