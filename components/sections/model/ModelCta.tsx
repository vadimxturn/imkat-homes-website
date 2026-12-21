// "Start Your ADU Journey with IMKAT Homes": the closing photo with the plan's 3D design and the consultation popup
import { ButtonLink, Container, Heading, Widget } from '@/components/elementor/Elementor';
import { BUILD, PHONE_LIGHT } from './icons';
import type { ModelSectionProps } from './context';
import type { ModelCtaSection } from '@/types/templates';

export default function ModelCta({ section, ctx }: ModelSectionProps<ModelCtaSection>) {
  return (
    <Container id="fd5efc9" level="parent">
      <Container id="6c2474b" settings='{"background_background":"classic"}'>
        <Container id="5055e93">
          <Heading id="e3aa7be">{ctx.t(section.title)}</Heading>
          <Container id="3fdd559" extra={['single-model-hero-btn']}>
            <Widget id="49b6132" type="button">
              <ButtonLink href={ctx.model.designerHref} label={ctx.t(section.build)} icon={BUILD} />
            </Widget>
            <Widget id="7bcfd41" type="button" extra={['backdrop-blur']}>
              <ButtonLink href={ctx.href(section.consult.href)} label={ctx.t(section.consult.label)} icon={PHONE_LIGHT} />
            </Widget>
          </Container>
        </Container>
      </Container>
    </Container>
  );
}
