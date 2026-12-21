// A questions section (posts, projects, office home pages): head, then the questions. The first one starts open.
import type { FaqHead } from '@/types/templates';

export interface FaqItem {
  question: string;
  /** May hold simple HTML (links, bold) */
  answerHtml: string;
}

interface Props {
  head: FaqHead;
  items: FaqItem[];
  /** How an answer is wrapped: in a text block (posts), or as it is (rich text) */
  answer: 'text-block' | 'html';
  t: (text: string) => string;
  href: (href: string) => string;
  polish: (html: string) => string;
}

export default function FaqSection({ head, items, answer, t, href, polish }: Props) {
  if (!items.length) return null;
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
        <FaqList items={items} answer={answer} polish={polish} />
      </div>
    </section>
  );
}

/** The questions alone, the first one open; also inside an Elementor accordion on the office questions pages */
export function FaqList({ items, answer, polish }: Pick<Props, 'items' | 'answer' | 'polish'>) {
  return (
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
              <div className="elementor-widget-text-editor">
                <p dangerouslySetInnerHTML={{ __html: polish(item.answerHtml) }} />
              </div>
            </div>
          )}
        </details>
      ))}
    </div>
  );
}
