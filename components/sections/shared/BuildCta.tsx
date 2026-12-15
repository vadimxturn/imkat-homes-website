// "Let's Build Your Dream ADU Together": the same box on posts and project pages, drawn twice (wide and phone
// layouts). Only the Elementor ids differ per page type; the page CSS styles each by id.
import { Container, Heading, Widget } from '@/components/elementor/Elementor';
import { CHECK_CIRCLE, DOLLAR_BAG } from '@/components/elementor/icons';
import type { BuildCtaFields } from '@/types/templates';

interface LayoutIds {
  drawing: string;
  title: string;
  text: string;
  list: string;
  button: string;
  /** How the button aligns on phones */
  buttonAlign: string;
}

export interface BuildCtaIds {
  root: string;
  /** The background container of the wide layout, and the wide layout itself */
  frame: string;
  wide: string;
  phone: string;
  layouts: { wide: LayoutIds; phone: LayoutIds };
}

interface Props {
  ids: BuildCtaIds;
  fields: BuildCtaFields;
  /** The drawing at the top of each layout (captured: an inline picture) */
  drawing: { wide: string; phone: string };
  t: (text: string) => string;
  href: (href: string) => string;
}

const CLASSIC = '{"background_background":"classic"}';
const LIST = ['elementor-align-start', 'elementor-icon-list--layout-traditional', 'elementor-list-item-link-full_width'];

function Layout({ which, ids, fields, drawing, t, href }: Props & { which: 'wide' | 'phone' }) {
  const id = ids.layouts[which];
  const text = t(which === 'wide' ? fields.text : fields.phoneText);
  return (
    <>
      <Widget id={id.drawing} type="image" html={drawing[which]} />
      <Heading id={id.title}>{t(fields.title)}</Heading>
      <Widget id={id.text} type="text-editor">
        {which === 'wide' && !fields.wideParagraph ? text : <p>{text}</p>}
      </Widget>
      <Widget id={id.list} type="icon-list" extra={LIST}>
        <ul className="elementor-icon-list-items">
          {fields.points.map((point) => (
            <li className="elementor-icon-list-item" key={point}>
              <span className="elementor-icon-list-icon" dangerouslySetInnerHTML={{ __html: CHECK_CIRCLE }} />
              <span className="elementor-icon-list-text">{t(point)}</span>
            </li>
          ))}
        </ul>
      </Widget>
      <Widget id={id.button} type="button" extra={['elementor-align-left', id.buttonAlign, 'elementor-widget__width-inherit']}>
        <a className="elementor-button elementor-button-link elementor-size-sm" href={href(fields.button.href)}>
          <span className="elementor-button-content-wrapper">
            <span className="elementor-button-icon" dangerouslySetInnerHTML={{ __html: DOLLAR_BAG }} />
            <span className="elementor-button-text">{t(fields.button.label)}</span>
          </span>
        </a>
      </Widget>
    </>
  );
}

export default function BuildCta(props: Props) {
  const { ids } = props;
  return (
    <Container id={ids.root} level="parent">
      <Container id={ids.frame} settings={CLASSIC}>
        <Container id={ids.wide} extra={['elementor-hidden-mobile']} settings={CLASSIC}>
          <Layout which="wide" {...props} />
        </Container>
      </Container>
      <Container id={ids.phone} extra={['elementor-hidden-widescreen', 'elementor-hidden-desktop', 'elementor-hidden-tablet']} settings={CLASSIC}>
        <Layout which="phone" {...props} />
      </Container>
    </Container>
  );
}
