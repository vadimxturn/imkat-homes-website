// "Explore more completed ADU projects": the three projects live chose, as a row (computers) and a grid (phones)
import { Container, Heading, Widget } from '@/components/elementor/Elementor';
import { relatedCardsInner } from '@/lib/render/relatedCards';
import type { ProjectSectionProps } from './context';
import type { RelatedProjectsSection } from '@/types/templates';

export default function RelatedProjects({ section, ctx }: ProjectSectionProps<RelatedProjectsSection>) {
  return (
    <Container id="4f92b63" level="parent">
      <Container id="7fe411f">
        <Widget id="f33e747" type="text-editor" extra={['elementor-widget__width-auto']}>
          {ctx.t(section.eyebrow)}
        </Widget>
        <Heading id="d8cd534" extra={['elementor-widget__width-inherit']}>
          {ctx.t(section.title)}
        </Heading>
        <Widget id="f7e50e3" type="text-editor" extra={['elementor-widget__width-inherit']}>
          {ctx.t(section.text)}
        </Widget>
      </Container>
      <Widget id="45c9319" type="shortcode" extra={['elementor-widget__width-inherit']} html={ctx.polish(relatedCardsInner(ctx.project.related, section.cardLabels))} />
    </Container>
  );
}
