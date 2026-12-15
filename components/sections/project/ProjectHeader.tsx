// Breadcrumb: home › Projects › this project
import { Container, Heading, Widget } from '@/components/elementor/Elementor';
import { HOME } from './icons';
import type { ProjectSectionProps } from './context';
import type { ProjectHeaderSection } from '@/types/templates';

function Chevron({ id }: { id: string }) {
  return (
    <Widget id={id} type="icon" extra={['elementor-view-default']}>
      <div className="elementor-icon-wrapper">
        <div className="elementor-icon">
          <i aria-hidden="true" className="fas fa-chevron-right" />
        </div>
      </div>
    </Widget>
  );
}

export default function ProjectHeader({ section, ctx }: ProjectSectionProps<ProjectHeaderSection>) {
  return (
    <Container id="86b96df" layout="boxed" level="parent">
      <Widget id="f9dbdc5" type="icon" extra={['icon_breatcrumb', 'elementor-view-default']}>
        <div className="elementor-icon-wrapper">
          <a aria-label={ctx.linkLabel(ctx.href('/'))} className="elementor-icon" href={ctx.href('/')} dangerouslySetInnerHTML={{ __html: HOME }} />
        </div>
      </Widget>
      <Chevron id="3b6f8a6" />
      <Heading id="260193e">
        <a href={ctx.href(section.list.href)}>{ctx.t(section.list.label)}</a>
      </Heading>
      <Chevron id="805ac7e" />
      <Heading id="ea8b456" type="theme-post-title" after={['elementor-page-title', 'elementor-widget-heading']}>
        <a href={ctx.project.path}>{ctx.project.title}</a>
      </Heading>
    </Container>
  );
}
