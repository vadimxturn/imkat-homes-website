// The article with its table of contents
import CapturedHtml from '@/components/ui/CapturedHtml';
import { Container, Shortcode } from '@/components/elementor/Elementor';
import type { PostSectionProps } from './context';
import type { ArticleSection } from '@/types/templates';

export default function Article({ ctx: { post, polish } }: PostSectionProps<ArticleSection>) {
  return (
    <Container id="4fcd6f5" level="parent">
      <Shortcode id="38afeb2">
        <div className="adu-blog-content-wrapper">
          <div className="adu-blog-nav">
            <ul>
              {post.nav.map((item) => (
                <li key={item.anchor}>
                  <a href={`#${item.anchor}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="adu-blog-content" dangerouslySetInnerHTML={{ __html: polish(post.bodyHtml) }} />
        </div>
        {post.afterArticleHtml && <CapturedHtml html={polish(post.afterArticleHtml)} name={`block under the article of ${post.path}`} />}
      </Shortcode>
    </Container>
  );
}
