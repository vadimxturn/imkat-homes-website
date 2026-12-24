// Title, the plan it was built from, the facts grid, the details, and the "ready to build" box
import { ButtonLink, Container, Heading, IconListItem, Widget } from '@/components/elementor/Elementor';
import { FACT_ICONS } from './icons';
import { planCardHtml } from '@/lib/render/projectParts';
import type { ProjectSectionProps } from './context';
import type { ProjectOverviewSection } from '@/types/templates';
import type { ProjectFact } from '@/types/project';

const CLASSIC = '{"background_background":"classic"}';
const WIDE = ['elementor-widget__width-inherit'];
const BUTTON = ['elementor-align-justify', 'elementor-mobile-align-justify', 'elementor-widget__width-inherit'];
const LIST = ['elementor-icon-list--layout-traditional', 'elementor-list-item-link-full_width'];

// Elementor ids of the facts: two grids of three, a label widget and a value widget each
const GRIDS: { id: string; facts: [ProjectFact, string, string][] }[] = [
// owner, 2026-12-23: no location on project pages, so the first grid has area and bedrooms only
  { id: 'd73829d', facts: [['area', 'e92e518', 'eb56a7e'], ['bedrooms', 'bff88d8', '8b58e6d']] },
  { id: '9036467', facts: [['year', 'ed76966', '27e7683'], ['style', 'f6728d6', '94266c2'], ['bathrooms', 'e08e087', '337637a']] },
];

export default function ProjectOverview({ section, ctx }: ProjectSectionProps<ProjectOverviewSection>) {
  const { project, t, href } = ctx;
  const { box } = section;
  return (
    <Container id="dea1de9" layout="boxed" level="parent">
      <Container id="73adc2c" settings={CLASSIC}>
        <Widget id="f04bc12" type="text-editor" extra={['elementor-widget__width-auto']}>
          {t(section.eyebrow)}
        </Widget>
        <Heading id="3b77106" level="h1" type="theme-post-title" after={['elementor-page-title', 'elementor-widget-heading']}>
          {project.title}
        </Heading>
        <Widget id="f4dd283" type="shortcode" html={`<div class="elementor-shortcode">${project.planCard ? ctx.polish(planCardHtml(project.planCard, t(section.planLabel))) : ''}</div>`} />
        <Widget id="6c941c7" type="text-editor" extra={['project_overview']}>
          <p>{t(section.overviewTitle)}</p>
        </Widget>
        <Container id="4b3e452">
          {GRIDS.map((grid) => (
            <Container id={grid.id} display="grid" key={grid.id}>
              {grid.facts.map(([fact, labelId, valueId]) => (
                <FactRow key={fact} labelId={labelId} valueId={valueId} icon={FACT_ICONS[fact]} label={t(section.factLabels[fact])} value={project.facts[fact]} />
              ))}
            </Container>
          ))}
        </Container>
        <Widget id="07e87b0" type="text-editor" extra={['project_overview']}>
          <p>{t(section.detailsTitle)}</p>
        </Widget>
        <Widget id="86b0435" type="text-editor" extra={WIDE}>
          {project.details}
        </Widget>
      </Container>
      <Container id="5edb8a9" settings={CLASSIC}>
        <Heading id="12a599e" extra={WIDE}>
          {t(box.title)}
        </Heading>
        <Widget id="575409c" type="text-editor" extra={WIDE}>
          <p>{t(box.text)}</p>
        </Widget>
        <Widget id="1fb00b4" type="button" extra={BUTTON}>
          <ButtonLink href={href(box.primary.href)} label={t(box.primary.label)} newTab />
        </Widget>
        <Widget id="c4c5a2b" type="button" extra={BUTTON}>
          <ButtonLink href={href(box.secondary.href)} label={t(box.secondary.label)} newTab />
        </Widget>
        {/* without a tour the button stays, hidden by the page CSS ("hide-link"), as WordPress drew it */}
        <Widget id="08f5ffc" type="button" extra={[...BUTTON, 'hide-link']}>
          <ButtonLink href={project.tourHref} label={t(box.tour)} newTab={Boolean(project.tourHref)} rel={project.tourHref ? 'nofollow' : undefined} />
        </Widget>
      </Container>
    </Container>
  );
}

function FactRow({ labelId, valueId, icon, label, value }: { labelId: string; valueId: string; icon: string; label: string; value?: string }) {
  return (
    <>
      <Widget id={labelId} type="icon-list" extra={LIST}>
        <ul className="elementor-icon-list-items">
          <IconListItem icon={icon}>{label}</IconListItem>
        </ul>
      </Widget>
      {value !== undefined && (
        <Widget id={valueId} type="text-editor" extra={WIDE}>
          {value}
        </Widget>
      )}
    </>
  );
}
