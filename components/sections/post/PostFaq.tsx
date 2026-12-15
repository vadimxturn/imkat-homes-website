// The post's own questions (posts without their own show the site's common questions, SharedFaq)
import type { PostSectionProps } from './context';
import type { PostFaqSection } from '@/types/templates';

export default function PostFaq({ section, ctx }: PostSectionProps<PostFaqSection>) {
  const items = ctx.post.faq ?? [];
  if (!items.length) return null;
  return (
    <section className="imk-faq">
      <div className="imk-faq__inner">
        <div className="imk-faq__head">
          <p className="imk-faq__eyebrow">
            <span />
            {ctx.t(section.eyebrow)}
          </p>
          <h2 className="imk-faq__title">{ctx.t(section.title)}</h2>
          <p className="imk-faq__text">{ctx.t(section.text)}</p>
          <div className="imk-faq__help">
            <strong>{ctx.t(section.help.title)}</strong>
            <span>{ctx.t(section.help.text)}</span>
            <a className="imk-faq__btn" href={ctx.href(section.help.link.href)}>
              {ctx.t(section.help.link.label)}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="imk-faq__list">
          {items.map((item, i) => (
            <details className="imk-faq__item" name="imk-faq-0" open={i === 0} key={item.question}>
              <summary>
                <span>{item.question}</span>
                <i aria-hidden="true" className="imk-faq__icon" />
              </summary>
              <div className="imk-faq__a">
                <div className="elementor-widget-text-editor">
                  <p dangerouslySetInnerHTML={{ __html: ctx.polish(item.answerHtml) }} />
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
