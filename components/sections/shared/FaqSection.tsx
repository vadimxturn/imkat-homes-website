// A questions section (posts, projects, office home pages): head, then the page's own questions, then any captured
// ones. The first question starts open.
import CapturedHtml from '@/components/ui/CapturedHtml';
import type { FaqHead } from '@/types/templates';

export interface FaqItem {
  question: string;
  /** May hold simple HTML (links, bold) */
  answerHtml: string;
}

interface Props {
  head: FaqHead;
  items: FaqItem[];
  /** How an answer is wrapped: in a text block (posts), as a bare paragraph (projects), or as it is (rich text) */
  answer: 'text-block' | 'paragraph' | 'html';
  /** Questions kept as captured, each one <details> element, after the page's own */
  captured?: string[];
  t: (text: string) => string;
  href: (href: string) => string;
  polish: (html: string) => string;
}

export default function FaqSection({ head, items, answer, captured = [], t, href, polish }: Props) {
  if (!items.length && !captured.length) return null;
  return (
    <section className="imk-faq">
      <div className="imk-faq__inner">
        <div className="imk-faq__head">
          <p className="imk-faq__eyebrow">
            <span />
            {t(head.eyebrow)}
          </p>
          <h2 className="imk-faq__title">{t(head.title)}</h2>
          <p className="imk-faq__text">{t(head.text)}</p>
          <div className="imk-faq__help">
            <strong>{t(head.help.title)}</strong>
            <span>{t(head.help.text)}</span>
            <a className="imk-faq__btn" href={href(head.help.link.href)}>
              {t(head.help.link.label)}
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
              {answer === 'html' ? (
                <div className="imk-faq__a" dangerouslySetInnerHTML={{ __html: polish(item.answerHtml) }} />
              ) : (
                <div className="imk-faq__a">
                  {answer === 'text-block' ? (
                    <div className="elementor-widget-text-editor">
                      <p dangerouslySetInnerHTML={{ __html: polish(item.answerHtml) }} />
                    </div>
                  ) : (
                    <p dangerouslySetInnerHTML={{ __html: polish(item.answerHtml) }} />
                  )}
                </div>
              )}
            </details>
          ))}
          {captured.map((html, i) => (
            <CapturedHtml key={i} html={polish(items.length ? html.replace(/(<details\b[^>]*?) open(="")?/, '$1') : html)} name="captured question" />
          ))}
        </div>
      </div>
    </section>
  );
}
