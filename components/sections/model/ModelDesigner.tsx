// "Build & Visualize Your Own ADU": what the 3D design tool does, and the button that opens this plan in it
import { ButtonLink, Container, Heading, IconListItem, Widget } from '@/components/elementor/Elementor';
import { BUILD_3D, DESIGN, DESIGNER_POINTS } from './icons';
import type { ModelSectionProps } from './context';
import type { ModelDesignerSection } from '@/types/templates';

const WIDE = ['elementor-widget__width-inherit'];
// the bold start of each point is styled in the page itself, as on live
const BOLD = { color: 'var(--Foundation-Dark-dark-500, #0F0F0F)', fontFamily: 'Montserrat', fontSize: 16, fontStyle: 'normal', fontWeight: 600, lineHeight: '160%' };

export default function ModelDesigner({ section, ctx }: ModelSectionProps<ModelDesignerSection>) {
  return (
    <Container id="797534c" level="parent">
      <Container id="917416d">
        <Container id="eb3bb80">
          <Widget id="168c3cd" type="text-editor" extra={['elementor-widget__width-auto']}>
            <p>{ctx.t(section.eyebrow)}</p>
          </Widget>
          <Heading id="94f17cd" extra={WIDE}>
            {ctx.t(section.title)}
          </Heading>
          <Widget id="37ffc36" type="text-editor" extra={WIDE}>
            <p>{ctx.t(section.text)}</p>
          </Widget>
          <Widget id="2e19b6c" type="icon-list" extra={['elementor-icon-list--layout-traditional', 'elementor-list-item-link-full_width']}>
            <ul className="elementor-icon-list-items">
              {section.points.map((point, i) => (
                <IconListItem icon={DESIGNER_POINTS[i]!} key={point.title}>
                  <span style={BOLD}>{ctx.t(point.title)}</span> {ctx.t(point.text)}
                </IconListItem>
              ))}
            </ul>
          </Widget>
        </Container>
        <Widget id="30a13f7" type="button" extra={['elementor-align-left', 'elementor-mobile-align-justify', ...WIDE]}>
          <ButtonLink href={ctx.model.designerHref} label={ctx.t(section.button)} icon={BUILD_3D} newTab />
        </Widget>
      </Container>
      <Container id="35a35d7" settings='{"background_background":"classic"}'>
        <Container id="44b7348">
          <Widget id="f7b9030" type="text-editor">
            <p>{ctx.t(section.photoLabel)}</p>
          </Widget>
          <Widget id="36a3450" type="icon" extra={['elementor-view-default']}>
            <div className="elementor-icon-wrapper">
              <div className="elementor-icon" dangerouslySetInnerHTML={{ __html: DESIGN }} />
            </div>
          </Widget>
        </Container>
      </Container>
    </Container>
  );
}
