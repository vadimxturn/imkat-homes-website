// The photos: a grid on computers, a slider on phones, both with a "view all" link
import { Container, Shortcode, Widget } from '@/components/elementor/Elementor';
import { galleryInner, sliderInner } from '@/lib/render/gallery';
import type { ProjectSectionProps } from './context';
import type { ProjectPhotosSection } from '@/types/templates';

const GALLERY_ID = 'ce1fb7e';
const ABSOLUTE = '{"_position":"absolute"}';
const PHONE_ONLY = ['elementor-hidden-widescreen', 'elementor-hidden-desktop', 'elementor-hidden-tablet'];

export default function ProjectPhotos({ section, ctx }: ProjectSectionProps<ProjectPhotosSection>) {
  const { project } = ctx;
  const viewAll = (
    <>
      <a className="view-all-photos-btn" href="#project-gallery">
        {ctx.t(section.countLabel, { count: String(project.photoCount) })}
      </a>{' '}
    </>
  );
  return (
    <>
      <Container id="f3d7506" layout="boxed" level="parent" extra={['elementor-hidden-mobile']}>
        <Container id="0d9131e" extra={['bg-cover']} settings='{"background_background":"classic"}' backgroundPhoto={project.mainPhoto} />
        <Container id="b42f094">
          <Widget id={GALLERY_ID} type="gallery" extra={['project-gallery']} settings={project.cover.settings} html={ctx.polishTop(galleryInner(project.cover, GALLERY_ID))} />
          <Shortcode id="39fb976" extra={['elementor-absolute']} settings={ABSOLUTE} domId="view-gallery">
            {viewAll}
          </Shortcode>
        </Container>
      </Container>
      <Container id="fe61c9d" level="parent" extra={PHONE_ONLY}>
        <Widget id="b2f6e89" type="shortcode" html={ctx.polishTop(sliderInner(project.slider.slides, project.slider.thumbs))} />
        <Shortcode id="b056603" extra={['elementor-absolute', ...PHONE_ONLY, 'elementor-hidden-mobile']} settings={ABSOLUTE}>
          {viewAll}
        </Shortcode>
      </Container>
    </>
  );
}
