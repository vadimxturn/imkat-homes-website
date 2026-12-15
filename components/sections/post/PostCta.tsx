// "Let's build your ADU": drawn twice, as the wide layout and the phone layout
import { Container, Heading, Widget } from '@/components/elementor/Elementor';
import { CHECK_CIRCLE, DOLLAR_BAG } from '@/components/elementor/icons';
import type { PostSectionProps } from './context';
import type { PostCtaSection } from '@/types/templates';

const CLASSIC = '{"background_background":"classic"}';
const LIST = ['elementor-align-start', 'elementor-icon-list--layout-traditional', 'elementor-list-item-link-full_width'];

// Elementor ids of the two layouts
const LAYOUTS = {
  wide: { drawing: '8e46b9a', title: '5ddd1d1', text: 'ec29607', list: '83b1a66', button: '7583563', buttonAlign: 'elementor-mobile-align-justify' },
  phone: { drawing: 'e780407', title: '54aa963', text: 'fa38649', list: '500197f', button: 'a7e3541', buttonAlign: 'elementor-mobile-align-left' },
} as const;

function Layout({ which, section, ctx }: PostSectionProps<PostCtaSection> & { which: keyof typeof LAYOUTS }) {
  const ids = LAYOUTS[which];
  const text = ctx.t(which === 'wide' ? section.text : section.phoneText);
  return (
    <>
      <Widget id={ids.drawing} type="image" html={ctx.shared.drawing[which]} />
      <Heading id={ids.title}>{ctx.t(section.title)}</Heading>
      <Widget id={ids.text} type="text-editor">
        {which === 'wide' && !section.wideParagraph ? text : <p>{text}</p>}
      </Widget>
      <Widget id={ids.list} type="icon-list" extra={LIST}>
        <ul className="elementor-icon-list-items">
          {section.points.map((point) => (
            <li className="elementor-icon-list-item" key={point}>
              <span className="elementor-icon-list-icon" dangerouslySetInnerHTML={{ __html: CHECK_CIRCLE }} />
              <span className="elementor-icon-list-text">{ctx.t(point)}</span>
            </li>
          ))}
        </ul>
      </Widget>
      <Widget id={ids.button} type="button" extra={['elementor-align-left', ids.buttonAlign, 'elementor-widget__width-inherit']}>
        <a className="elementor-button elementor-button-link elementor-size-sm" href={ctx.href(section.button.href)}>
          <span className="elementor-button-content-wrapper">
            <span className="elementor-button-icon" dangerouslySetInnerHTML={{ __html: DOLLAR_BAG }} />
            <span className="elementor-button-text">{ctx.t(section.button.label)}</span>
          </span>
        </a>
      </Widget>
    </>
  );
}

export default function PostCta(props: PostSectionProps<PostCtaSection>) {
  return (
    <Container id="03f0ac8" level="parent">
      <Container id="64ae0f3" settings={CLASSIC}>
        <Container id="32eecaa" extra={['elementor-hidden-mobile']} settings={CLASSIC}>
          <Layout which="wide" {...props} />
        </Container>
      </Container>
      <Container id="acb4d0b" extra={['elementor-hidden-widescreen', 'elementor-hidden-desktop', 'elementor-hidden-tablet']} settings={CLASSIC}>
        <Layout which="phone" {...props} />
      </Container>
    </Container>
  );
}
