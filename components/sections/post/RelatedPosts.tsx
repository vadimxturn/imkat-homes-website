// "More articles": cards of the posts this one links to
import { Container, Heading, Shortcode, Widget } from '@/components/elementor/Elementor';
import { ARROW_UP_RIGHT, CALENDAR_SMALL } from '@/components/elementor/icons';
import CapturedHtml from '@/components/ui/CapturedHtml';
import PostImage, { largeCopy } from './PostImage';
import type { PostSectionProps } from './context';
import type { RelatedPostsSection } from '@/types/templates';

export default function RelatedPosts({ section, ctx: { post, postAt, t } }: PostSectionProps<RelatedPostsSection>) {
  return (
    <Container id="503a512" level="parent">
      <Container id="52c0308">
        <Widget id="520608f" type="text-editor" extra={['elementor-widget__width-auto']}>
          <p>{t(section.eyebrow)}</p>
        </Widget>
        <Heading id="b8e9c57" extra={['elementor-widget__width-inherit']}>
          {t(section.title)}
        </Heading>
        <Widget id="ffcc522" type="text-editor" extra={['elementor-widget__width-inherit']}>
          <p>{t(section.text)}</p>
        </Widget>
      </Container>
      <Shortcode id="b7c9339">
        <div className="latest-posts-except-current" id="post-results">
          {post.related.map(postAt).map((card) => (
            <article key={card.path}>
              <a href={card.path}>
                <div className="post-image">
                  <PostImage image={largeCopy(card.image)} className="attachment-large size-large wp-post-image" />
                  <div className="post-category-badge">
                    <div className="post-categories">
                      <span className="post-category">{card.category}</span>
                    </div>
                  </div>
                </div>
                <div className="post-body-wrapper">
                  <div className="post-title-wrapper">
                    <h3>{card.title}</h3>
                    <div className="link-icon" dangerouslySetInnerHTML={{ __html: ARROW_UP_RIGHT }} />
                  </div>
                  <div className="post-publish-date">
                    <CapturedHtml html={CALENDAR_SMALL} name="calendar icon" />
                    <p>{card.dateLabel}</p>
                  </div>
                  <div className="post-excerpt-wrapper">
                    <p />
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </Shortcode>
    </Container>
  );
}
