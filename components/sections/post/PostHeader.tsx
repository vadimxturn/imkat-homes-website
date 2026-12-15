// Category or "Featured" badge, date, title and the post's photo
import { Container, Heading, Shortcode, Widget } from '@/components/elementor/Elementor';
import { CALENDAR } from '@/components/elementor/icons';
import PostImage from './PostImage';
import type { PostSectionProps } from './context';
import type { PostHeaderSection } from '@/types/templates';

export default function PostHeader({ ctx: { post } }: PostSectionProps<PostHeaderSection>) {
  return (
    <Container id="f9d3399" level="parent">
      <Container id="826b829">
        <Container id="7fb84c1" layout="boxed">
          <Container id="928dab5">
            <Shortcode id="04d5c97">
              <span className={`post-badge ${post.badge.kind}`}>{post.badge.label}</span>
            </Shortcode>
            <Widget id="0fd5869" type="post-info" extra={['elementor-align-left']}>
              <ul className="elementor-icon-list-items elementor-post-info">
                <li className="elementor-icon-list-item elementor-repeater-item-cd562bf" itemProp="datePublished">
                  <span className="elementor-icon-list-icon" dangerouslySetInnerHTML={{ __html: CALENDAR }} />
                  <span className="elementor-icon-list-text elementor-post-info__item elementor-post-info__item--type-date">
                    <time>{post.dateLabel}</time>
                  </span>
                </li>
              </ul>
            </Widget>
          </Container>
          <Heading id="e3557eb" level="h1" type="theme-post-title" after={['elementor-page-title', 'elementor-widget-heading']}>
            {post.title}
          </Heading>
        </Container>
      </Container>
      <Widget id="c95e554" type="theme-post-featured-image" after={['elementor-widget-image']}>
        <PostImage image={post.image} className={post.image.className} priority />
      </Widget>
    </Container>
  );
}
