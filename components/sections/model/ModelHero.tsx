// The plan's name, category, size and rooms over its photo (set in the page styles), with "Build This Model" and the
// consultation popup. Elementor draws it twice: once for wide screens, once for phones, with other icons.
import { Container, Heading, Widget } from '@/components/elementor/Elementor';
import { AREA, BATH, BED, BUILD, HERO_AREA, HERO_BATH, HERO_BED, PHONE_DARK, PHONE_LIGHT } from './icons';
import type { ModelContext, ModelSectionProps } from './context';
import type { ModelHeroSection } from '@/types/templates';

const BACKGROUND = '{"background_background":"classic"}';

function Category({ id, ctx }: { id: string; ctx: ModelContext }) {
  return (
    <Widget id={id} type="post-info" extra={['elementor-widget__width-auto']}>
      <ul className="elementor-inline-items elementor-icon-list-items elementor-post-info">
        <li className="elementor-icon-list-item elementor-repeater-item-5e60829 elementor-inline-item" itemProp="about">
          <span className="elementor-icon-list-text elementor-post-info__item elementor-post-info__item--type-terms">
            <span className="elementor-post-info__terms-list">
              <a className="elementor-post-info__terms-list-item" href={ctx.model.category.href}>
                {ctx.model.category.label}
              </a>
            </span>
          </span>
        </li>
      </ul>
    </Widget>
  );
}

/** An inline icon list: [icon, text] pairs */
export function InlineList({ id, extra, items }: { id: string; extra: string[]; items: [string, string][] }) {
  return (
    <Widget id={id} type="icon-list" extra={extra}>
      <ul className="elementor-icon-list-items elementor-inline-items">
        {items.map(([icon, text]) => (
          <li className="elementor-icon-list-item elementor-inline-item" key={text}>
            <span className="elementor-icon-list-icon" dangerouslySetInnerHTML={{ __html: icon }} />
            <span className="elementor-icon-list-text">{text}</span>
          </li>
        ))}
      </ul>
    </Widget>
  );
}

function Button({ id, extra, href, icon, label, rel }: { id: string; extra?: string[]; href: string; icon: string; label: string; rel?: string }) {
  return (
    <Widget id={id} type="button" extra={extra}>
      <a className="elementor-button elementor-button-link elementor-size-sm" href={href} rel={rel}>
        <span className="elementor-button-content-wrapper">
          <span className="elementor-button-icon" dangerouslySetInnerHTML={{ __html: icon }} />
          <span className="elementor-button-text">{label}</span>
        </span>
      </a>
    </Widget>
  );
}

export default function ModelHero({ section, ctx }: ModelSectionProps<ModelHeroSection>) {
  const { model } = ctx;
  const facts = (icons: [string, string, string]): [string, string][] => [
    [icons[0], model.facts.area],
    [icons[1], model.facts.bedrooms],
    [icons[2], model.facts.bathrooms],
  ];
  const build = ctx.t(section.build);
  const consult = ctx.t(section.consult.label);
  return (
    <Container id="2ad6bb1" level="parent">
      <Container id="254ff5d" extra={['overlay-banner']} settings={BACKGROUND}>
        <Container id="0b40728" extra={['elementor-hidden-mobile']}>
          <Category id="32cee82" ctx={ctx} />
          <Heading id="46c47fe" level="h1" type="theme-post-title" after={['elementor-page-title', 'elementor-widget-heading']}>
            {model.name}
          </Heading>
          <InlineList id="5cf5a83" extra={['elementor-icon-list--layout-inline', 'elementor-align-start', 'elementor-list-item-link-full_width']} items={facts([HERO_AREA, HERO_BED, HERO_BATH])} />
          <Container id="dc8135d" extra={['single-model-hero-btn']}>
            <Button id="5168937" href={model.designerHref} icon={BUILD} label={build} rel="nofollow" />
            <Button id="abfaaaa" extra={['backdrop-blur']} href={ctx.href(section.consult.href)} icon={PHONE_LIGHT} label={consult} />
          </Container>
        </Container>
      </Container>
      <Container id="f90968d" extra={['elementor-hidden-widescreen', 'elementor-hidden-desktop', 'elementor-hidden-tablet']} settings={BACKGROUND}>
        <Category id="e89c0a5" ctx={ctx} />
        <Heading id="71e980c" type="theme-post-title" after={['elementor-page-title', 'elementor-widget-heading']}>
          {model.name}
        </Heading>
        <InlineList id="f0f8f8d" extra={['elementor-icon-list--layout-inline', 'elementor-align-start', 'elementor-mobile-align-start', 'elementor-list-item-link-full_width']} items={facts([AREA, BED, BATH])} />
        {/* the phone buttons link to "#", as captured from the live WordPress page */}
        <Container id="9f6c5a3" extra={['single-model-hero-btn', 'mb']}>
          <Button id="3cdec2a" href="#" icon={BUILD} label={build} />
          <Button id="37c5f72" extra={['backdrop-blur']} href="#" icon={PHONE_DARK} label={consult} />
        </Container>
      </Container>
    </Container>
  );
}
