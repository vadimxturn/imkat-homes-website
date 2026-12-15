import ButtonLink from '@/components/ui/ButtonLink';
import SectionHead from '@/components/ui/SectionHead';
import { projectCards } from '@/lib/data/cityFragments';
import type { ProjectsSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Projects({ section, ctx: { city, t, href, polish } }: SectionProps<ProjectsSection>) {
  return (
    <section className="imk-svc-sec" id="city-projects" aria-labelledby="city-projects-title">
      <div className="imk-svc__inner">
        <SectionHead
          layout="row"
          eyebrow={t(section.eyebrow)}
          title={t(section.title)}
          id="city-projects-title"
          text={city.projects.text}
          aside={
            <ButtonLink href={href(section.link.href)} variant="ghost">
              {section.link.label}
            </ButtonLink>
          }
        />
        <div className="projects-wrapper" dangerouslySetInnerHTML={{ __html: polish(projectCards(city)) }} />
      </div>
    </section>
  );
}
