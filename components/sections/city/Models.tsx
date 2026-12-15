import ButtonLink from '@/components/ui/ButtonLink';
import CapturedHtml from '@/components/ui/CapturedHtml';
import SectionHead from '@/components/ui/SectionHead';
import { sharedPieces } from '@/lib/data/cityFragments';
import type { ModelsSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Models({ section, ctx: { t, href, polish } }: SectionProps<ModelsSection>) {
  return (
    <section className="imk-svc-sec" aria-labelledby="city-models">
      <div className="imk-svc__inner">
        <SectionHead
          layout="row"
          eyebrow={t(section.eyebrow)}
          title={t(section.title)}
          id="city-models"
          text={t(section.text)}
          aside={
            <ButtonLink href={href(section.link.href)} variant="ghost">
              {section.link.label}
            </ButtonLink>
          }
        />
        <CapturedHtml html={polish(sharedPieces().models)} name="model cards" />
      </div>
    </section>
  );
}
