// Sections every city page shares word for word: the reviews wall and the common questions
import CapturedHtml from '@/components/ui/CapturedHtml';
import { sharedPieces } from '@/lib/data/cityFragments';
import type { FaqSection, ReviewsSection } from '@/types/templates';
import type { SectionProps } from './context';

export function Reviews({ ctx: { polish } }: SectionProps<ReviewsSection>) {
  return <CapturedHtml html={polish(sharedPieces().reviews)} name="reviews" />;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The common questions; a city with questions of its own (content/extra/city-details.json "faq") shows them first */
export function Faq({ ctx: { polish, city } }: SectionProps<FaqSection>) {
  // not a rule topic: kept beside them in the same entry, so the rule tabs never see it
  const own = (city.rules.local as { faq?: { q: string; a: string }[] } | undefined)?.faq ?? [];
  let html = sharedPieces().faq;
  if (own.length) {
    const items = own
      .map((f, i) => `<details class="imk-faq__item" name="imk-faq-0"${i === 0 ? ' open=""' : ''}><summary><span>${esc(f.q)}</span><i aria-hidden="true" class="imk-faq__icon"></i></summary><div class="imk-faq__a"><p>${esc(f.a)}</p></div></details>`)
      .join('');
    html = html
      .replace(/(<h2 class="imk-faq__title">)[^<]*(<\/h2>)/, `$1Frequently Asked Questions About ADUs in ${esc(city.name)}$2`)
      .replace(/<details class="imk-faq__item" name="imk-faq-0" open="">/, '<details class="imk-faq__item" name="imk-faq-0">')
      // an Arizona city shows its own questions only: the common ones are about California
      .replace(/<div class="imk-faq__list">[\s\S]*$/, (list) => (city.state === 'AZ' ? `<div class="imk-faq__list">${items}</div></div></section>` : list.replace('<div class="imk-faq__list">', `<div class="imk-faq__list">${items}`)));
  }
  return <CapturedHtml html={polish(html)} name="questions" />;
}
