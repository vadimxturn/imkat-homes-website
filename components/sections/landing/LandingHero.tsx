// The city headline over the hero photo (set in the page styles), the estimate button and the proof row
import { ButtonLink, Container, Widget } from '@/components/elementor/Elementor';
import type { LandingSectionProps } from './context';
import type { LandingHeroSection } from '@/types/templates';

const BACKGROUND = '{"background_background":"classic"}';
const GOLD = { color: '#D7B285' };

function Label({ id, extra, children }: { id: string; extra: string[]; children: string }) {
  return (
    <Widget id={id} type="heading" extra={extra}>
      <div className="elementor-heading-title elementor-size-default">{children}</div>
    </Widget>
  );
}

const Divider = ({ id }: { id: string }) => (
  <Widget id={id} type="divider" extra={['elementor-widget__width-auto', 'ikl-vsep', 'elementor-hidden-mobile', 'elementor-widget-divider--view-line']}>
    <div className="elementor-divider">
      <span className="elementor-divider-separator" />
    </div>
  </Widget>
);

export default function LandingHero({ section, ctx }: LandingSectionProps<LandingHeroSection>) {
  const { t } = ctx;
  return (
    <Container id="6d0b923c" as="section" level="parent" extra={['ikl-hero']} settings={BACKGROUND}>
      <Container id="55ed37ed">
        <Container id="1ada0d7c">
          <Label id="79ea471e" extra={['elementor-widget__width-auto', 'ikl-eyebrow', 'ikl-eyebrow--hero']}>
            {t(section.eyebrow)}
          </Label>
          <Container id="297c7e37">
            <Widget id="9644786" type="heading" extra={['elementor-widget__width-initial', 'elementor-widget-mobile__width-inherit']}>
              <h1 className="elementor-heading-title elementor-size-default">
                {ctx.entry.h1After ? (
                  <>
                    <span style={GOLD}>{ctx.entry.city}</span> {ctx.entry.h1After}
                  </>
                ) : (
                  <>
                    {t(section.title)} <span style={GOLD}>{ctx.entry.city}</span>
                  </>
                )}
              </h1>
            </Widget>
            <Widget id="24d17237" type="text-editor" extra={['ikl-text', 'elementor-hidden-mobile', 'elementor-widget__width-initial']}>
              <p>{t(section.text)}</p>
            </Widget>
            <Widget id="4d74380" type="text-editor" extra={['ikl-text', 'elementor-hidden-desktop', 'elementor-hidden-tablet']}>
              <p>{t(section.phoneText)}</p>
            </Widget>
          </Container>
          <Container id="35a34505">
            <Widget id="592ee5d4" type="button" extra={['ikl-btn', 'elementor-mobile-align-justify', 'elementor-widget-mobile__width-initial']}>
              <ButtonLink href={ctx.href(section.button.href)} label={t(section.button.label)} />
            </Widget>
            <Widget id="7d9e9712" type="text-editor" extra={['ikl-text', 'elementor-hidden-mobile']}>
              <p>{t(section.note)}</p>
            </Widget>
          </Container>
          <Container id="da0938a">
            <Container id="71d10528" extra={['ikl-hug']}>
              <Widget id="4508e20" type="spacer" extra={['elementor-widget__width-initial', 'ikl-svg']}>
                <div className="elementor-spacer">
                  <div className="elementor-spacer-inner" />
                </div>
              </Widget>
              <Label id="73fa1a5" extra={['elementor-widget__width-auto']}>
                {t(section.rating)}
              </Label>
            </Container>
            <Divider id="74fc47b9" />
            <Label id="75a0885f" extra={['elementor-widget__width-auto', 'elementor-hidden-mobile']}>
              {t(section.license)}
            </Label>
            <Divider id="cefee18" />
            <Label id="d843a7a" extra={['elementor-widget__width-auto', 'elementor-hidden-mobile']}>
              {t(section.bbb)}
            </Label>
          </Container>
        </Container>
      </Container>
    </Container>
  );
}
