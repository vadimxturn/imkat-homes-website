// "Everything You Need to Plan Your ADU": three cards (interior packages, open house, model catalog)
import { ButtonLink, Container, Heading, Widget } from '@/components/elementor/Elementor';
import { imgTag } from '@/lib/render/gallery';
import { DOWNLOAD, REGISTER } from './icons';
import type { ModelSectionProps } from './context';
import type { ModelResourcesSection } from '@/types/templates';

const WIDE = ['elementor-widget__width-inherit'];
const BUTTON = ['elementor-align-justify', 'elementor-mobile-align-justify', ...WIDE];
// The cards in order. The open house card has its photo in the page styles, the others as a picture
const CARDS = [
  { box: '119caa3', head: '18897ac', title: 'df18371', text: '2fe4c1e', image: '407c8c3', button: 'cab38dd', icon: DOWNLOAD },
  { box: '241a831', head: '0ec6638', title: '31edc23', text: '52fb68d', image: undefined, button: 'a09f9ef', icon: REGISTER },
  { box: '7914c73', head: '09a99c6', title: 'cc6dbd7', text: '7ab7ff7', image: '03ead96', button: 'bc34d38', icon: DOWNLOAD },
] as const;

export default function ModelResources({ section, ctx }: ModelSectionProps<ModelResourcesSection>) {
  return (
    <Container id="ba4f48b" level="parent">
      <Container id="5714e2f">
        <Widget id="3783fdb" type="text-editor" extra={['elementor-widget__width-auto']}>
          <p>{ctx.t(section.eyebrow)}</p>
        </Widget>
        <Heading id="ff4dad3" extra={WIDE}>
          {ctx.t(section.title)}
        </Heading>
        <Widget id="957dd6b" type="text-editor" extra={WIDE}>
          <p>{ctx.t(section.text)}</p>
        </Widget>
      </Container>
      <Container id="6326b35">
        {CARDS.map((ids, i) => {
          const card = section.cards[i]!;
          return (
            <Container id={ids.box} settings={ids.image ? undefined : '{"background_background":"classic"}'} key={ids.box}>
              <Container id={ids.head}>
                <Heading id={ids.title}>{ctx.t(card.title)}</Heading>
                <Widget id={ids.text} type="text-editor" extra={WIDE}>
                  <p>{ctx.t(card.text)}</p>
                </Widget>
              </Container>
              {ids.image && card.photo && <Widget id={ids.image} type="image" html={ctx.polish(imgTag(card.photo, `attachment-full size-full wp-image-${card.photo.mediaId}`))} />}
              <Widget id={ids.button} type="button" extra={BUTTON}>
                <ButtonLink href={ctx.href(card.button.href)} label={ctx.t(card.button.label)} icon={ids.icon} newTab />
              </Widget>
            </Container>
          );
        })}
      </Container>
    </Container>
  );
}
