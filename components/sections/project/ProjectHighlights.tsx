// "Project highlights": video tour and the photo gallery
import { Container, Heading, Widget } from '@/components/elementor/Elementor';
import CapturedHtml from '@/components/ui/CapturedHtml';
import { galleryInner } from '@/lib/render/gallery';
import { videoWidget } from '@/lib/render/projectParts';

// the gallery's Elementor id: "view all photos" leads to it (#project-gallery)
const GALLERY_ID = '8cf8557';
import type { ProjectSectionProps } from './context';
import type { ProjectHighlightsSection } from '@/types/templates';

export default function ProjectHighlights({ section, ctx }: ProjectSectionProps<ProjectHighlightsSection>) {
  const { highlights } = ctx.project;
  return (
    <Container id="6efc80b" layout="boxed" level="parent">
      <Widget id="5f125ee" type="text-editor" extra={['elementor-widget__width-auto']}>
        <p>{ctx.t(section.eyebrow)}</p>
      </Widget>
      {highlights.title && (
        <Heading id="b8c3446" extra={['elementor-widget__width-inherit']}>
          {highlights.title}
        </Heading>
      )}
      {highlights.text && (
        <Widget id="e36d7ab" type="text-editor" extra={['elementor-widget__width-initial']}>
          {highlights.text}
        </Widget>
      )}
      {highlights.video && <CapturedHtml html={ctx.polish(videoWidget(highlights.video))} name={`video of ${ctx.project.path}`} />}
      <Widget id={GALLERY_ID} type="gallery" settings={highlights.gallery.settings} domId="project-gallery" html={ctx.polish(galleryInner(highlights.gallery, GALLERY_ID))} />
    </Container>
  );
}
