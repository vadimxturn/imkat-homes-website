// "Let's Build Your Dream ADU Together": the same box on posts and project pages, drawn twice (wide and phone
// layouts). Only the Elementor ids differ per page type; the page CSS styles each by id.
import { ButtonLink, Container, Heading, IconListItem, Widget } from '@/components/elementor/Elementor';
import { CHECK_CIRCLE, DOLLAR_BAG } from '@/components/elementor/icons';
import { lockup } from '@/lib/data/lockup';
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
  t: (text: string) => string;
  href: (href: string) => string;
}

const CLASSIC = '{"background_background":"classic"}';
const LIST = ['elementor-align-start', 'elementor-icon-list--layout-traditional', 'elementor-list-item-link-full_width'];

function Layout({ which, ids, fields, t, href }: Props & { which: 'wide' | 'phone' }) {
  const id = ids.layouts[which];
  const text = t(which === 'wide' ? fields.text : fields.phoneText);
  return (
    <>
      <Widget id={id.drawing} type="image" html={lockup()} />
      <Heading id={id.title}>{t(fields.title)}</Heading>
      <Widget id={id.text} type="text-editor">
        {which === 'wide' && !fields.wideParagraph ? text : <p>{text}</p>}
      </Widget>
      <Widget id={id.list} type="icon-list" extra={LIST}>
        <ul className="elementor-icon-list-items">
          {fields.points.map((point) => (
            <IconListItem icon={CHECK_CIRCLE} key={point}>
              {t(point)}
            </IconListItem>
          ))}
        </ul>
      </Widget>
      <Widget id={id.button} type="button" extra={['elementor-align-left', id.buttonAlign, 'elementor-widget__width-inherit']}>
        <ButtonLink href={href(fields.button.href)} label={t(fields.button.label)} icon={DOLLAR_BAG} />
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
