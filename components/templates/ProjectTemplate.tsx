// A finished project's page: the sections listed for its site in content/templates/project-page.json, in that
// order, filled with the project's content (lib/data/projects.ts). The root keeps WordPress's classes, which the
// page styles use.
import type { ComponentType } from 'react';
import { allPaths } from '@/lib/content';
import { fixProjectCopy, projectExtras } from '@/lib/buyerPages';
import { isClientDesign } from '@/lib/clientDesign';
import { getProject } from '@/lib/data/projects';
import { getSite } from '@/lib/data/sites';
import { projectPageTemplate } from '@/lib/templates/projectPage';
import { fillTokens } from '@/lib/text/tokens';
import { siteHref, siteLinks } from '@/lib/render/links';
import { linkLabel, polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import type { ProjectSection } from '@/types/templates';
import type { Project } from '@/types/project';
import type { ProjectContext, ProjectExtras, ProjectSectionProps } from '@/components/sections/project/context';
import ProjectHeader from '@/components/sections/project/ProjectHeader';
import ProjectPhotos from '@/components/sections/project/ProjectPhotos';
import ProjectOverview from '@/components/sections/project/ProjectOverview';
import ProjectHighlights from '@/components/sections/project/ProjectHighlights';
import BuildLike from '@/components/sections/project/BuildLike';
import HeroPhoto from '@/components/sections/shared/HeroPhoto';
import ProjectReviews from '@/components/sections/project/ProjectReviews';
import ProjectCta from '@/components/sections/project/ProjectCta';
import RelatedProjects from '@/components/sections/project/RelatedProjects';
import ProjectFaq from '@/components/sections/project/ProjectFaq';

type SectionComponent = ComponentType<ProjectSectionProps<never>>;
const SECTIONS: Record<ProjectSection['type'], SectionComponent> = {
  projectHeader: ProjectHeader,
  projectPhotos: ProjectPhotos,
  projectOverview: ProjectOverview,
  projectHighlights: ProjectHighlights,
  buildLike: BuildLike,
  projectReviews: ProjectReviews,
  projectCta: ProjectCta,
  relatedProjects: RelatedProjects,
  projectFaq: ProjectFaq,
};

let paths: Set<string> | undefined;

export default function ProjectTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const found = getProject(path);
  if (!found) throw new Error(`ProjectTemplate: no project at ${path}`);
  // the client's design (content/client-design.json): his December page, with the slips of the copied text fixed
  const client = isClientDesign(path);
  const project: Project = client ? { ...(JSON.parse(fixProjectCopy(JSON.stringify(found))) as Project), live: found.site === 'main' && found.live } : found;
  const site = getSite(project.site);
  const template = projectPageTemplate(project.site, project.live);
  const reno = project.site === 'reno';
  const extras = client && !reno ? (projectExtras(path, (paths ??= new Set(allPaths()))) as ProjectExtras | null) : null;
  const tokens = { quote: site.quoteHref };
  const where = `content/templates/project-page.json (${path})`;
  const polish = (html: string, eager: number) => polishHtml(siteLinks(site, reno ? renoCopy(html) : html), { site: project.site, wpBase, reno, eager });
  const ctx: ProjectContext = {
    project,
    site,
    extras,
    t: (text, more) => fillTokens(text, { ...tokens, ...more }, where),
    href: (href) => siteHref(site, fillTokens(href, tokens, where)),
    polish: (html) => polish(html, 0),
    polishTop: (html) => polish(html, 4),
    linkLabel,
  };
  return (
    <>
      {project.heroPhoto && <HeroPhoto layout="7233" container="0d9131e" src={project.heroPhoto} />}
      <div className={project.rootClass} data-elementor-id="7233" data-elementor-post-type="elementor_library" data-elementor-type="single-page">
        {template.sections.map((section, i) => {
          const Section = SECTIONS[section.type] as ComponentType<ProjectSectionProps<typeof section>>;
          return <Section key={`${section.type}-${i}`} section={section} ctx={ctx} />;
        })}
      </div>
    </>
  );
}
