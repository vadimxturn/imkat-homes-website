import SectionHead from '@/components/ui/SectionHead';
import Img from '@/components/ui/Img';
import type { ProcessSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Process({ section, ctx: { city, t } }: SectionProps<ProcessSection>) {
  return (
    <section className="imk-svc-sec imk-svc-sec--cream" aria-labelledby="city-process">
      <div className="imk-svc__inner">
        <SectionHead eyebrow={t(section.eyebrow)} title={city.process.title} id="city-process" text={city.process.text} />
        <ol className="imk-steps7 imk-city-steps">
          {section.steps.map((step, i) => (
            <li key={step.title}>
              <Img src={step.image} alt="" />
              <div>
                <span className="imk-steps7__n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
