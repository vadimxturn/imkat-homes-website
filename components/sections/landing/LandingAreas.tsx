// The towns the city page serves, next to the map of the area
import { ButtonLink, Container, Widget } from '@/components/elementor/Elementor';
import type { LandingSectionProps } from './context';
import type { LandingAreasSection } from '@/types/templates';
import type { CityLanding } from '@/types/landing';

const BACKGROUND = '{"background_background":"classic"}';
const esc = (s: string | number) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// as WordPress wrote it; the page fixes add the smaller copies and lazy loading
function mapImage(img: CityLanding['mapImage']): string {
  const srcset = img.srcset ? ` srcset="${esc(img.srcset)}"` : '';
  return `<img decoding="async" alt="${esc(img.alt)}" class="${esc(img.class)}" height="${img.height}" sizes="${esc(img.sizes)}" src="${esc(img.src)}"${srcset} width="${img.width}">`;
}

export default function LandingAreas({ section, ctx }: LandingSectionProps<LandingAreasSection>) {
  const { t, entry } = ctx;
  return (
    <Container id="1effa1d4" as="section" level="parent" settings={BACKGROUND}>
      <Container id="1c253a15">
        <Container id="7f296725" extra={['ikl-areas-copy']}>
          <Widget id="6caeb608" type="heading" extra={['elementor-widget__width-auto', 'ikl-eyebrow']}>
            <div className="elementor-heading-title elementor-size-default">{t(section.eyebrow)}</div>
          </Widget>
          <Widget id="311013fc" type="heading">
            <h2 className="elementor-heading-title elementor-size-default">
              {ctx.line('areasTitle')} <span style={{ color: '#D7B285' }}>{t(section.titleAccent)}</span>
            </h2>
          </Widget>
          <Widget id="7e0a41d" type="text-editor" extra={['ikl-text']}>
            <p>{ctx.line('areasText')}</p>
          </Widget>
          <Container id="58c070d0">
            {entry.areas.map((area) => (
              // drawn as the template drew them (no data-e-type), so the page styles see the same markup
              <div
                className={`elementor-element elementor-element-${area.id} elementor-widget__width-auto${area.hideOnPhone ? ' elementor-hidden-mobile' : ''} elementor-widget elementor-widget-heading`}
                data-id={area.id}
                data-element_type="widget"
                data-widget_type="heading.default"
                key={area.id}
              >
                <div className="elementor-heading-title elementor-size-default">{area.name}</div>
              </div>
            ))}
          </Container>
          <Widget id="b46395a" type="button" extra={['ikl-btn', 'elementor-hidden-mobile']}>
            <ButtonLink href={ctx.href(section.button.href)} label={t(section.button.label)} />
          </Widget>
        </Container>
        <Container id="5d2a47db" extra={['ikl-areas-map', 'ikl-grow']}>
          <Widget id="69e39905" type="image" html={ctx.polish(mapImage(entry.mapImage))} />
        </Container>
      </Container>
    </Container>
  );
}
