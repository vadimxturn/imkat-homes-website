// The package's name over its photo (HeroPhoto), the consultation popup and the Google rating
import { ButtonLink, Container, Heading, IconListItem, Widget } from '@/components/elementor/Elementor';
import { withSiteRating } from '@/lib/data/sites';
import { imgTag } from '@/lib/render/gallery';
import { CONSULT, GOOGLE } from './icons';
import type { PackageSectionProps } from './context';

const REVIEWERS = { src: 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/02/01061323/Frame-19.png', alt: 'Icons Frame', width: 104, height: 32 };

export default function PackageHero({ pkg, site, polish }: PackageSectionProps) {
  return (
    <Container id="78d6096" level="parent">
      <Container id="a56137a" extra={['package-overlay']} settings='{"background_background":"classic"}'>
        <Heading id="8c17149" type="theme-post-title" extra={['elementor-widget__width-auto']} after={['elementor-page-title', 'elementor-widget-heading']}>
          {`Package ${pkg.number}`}
        </Heading>
        <Heading id="58bcc37" level="h1">
          {pkg.name}
        </Heading>
        <Widget id="48b5858" type="button" extra={['elementor-align-left', 'single-package-btn']}>
          <ButtonLink href={site.quoteHref} label="Book Free Consultation" icon={CONSULT} />
        </Widget>
        <Container id="7868930">
          <Widget id="d414702" type="image" html={polish(imgTag(REVIEWERS, 'attachment-large size-large wp-image-7732'))} />
          <Widget id="8c99269" type="icon-list" extra={['elementor-icon-list--layout-inline', 'elementor-align-center', 'singl-package-banner-list', 'elementor-list-item-link-full_width']}>
            <ul className="elementor-icon-list-items elementor-inline-items">
              {pkg.trust.map((text, i) => (
                <IconListItem icon={i === 0 ? GOOGLE : undefined} inline key={text}>
                  {withSiteRating(site, text)}
                </IconListItem>
              ))}
            </ul>
          </Widget>
        </Container>
      </Container>
    </Container>
  );
}
