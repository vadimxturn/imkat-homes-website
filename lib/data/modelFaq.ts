// The questions a main-site model page shows (its own, then the common ones), as HTML for the page's FAQPage
// structured data (lib/seo.js faqSchema), so the search data lists exactly the questions on the page.
import { modelExtras } from '@/lib/buyerPages';
import { modelShared } from '@/lib/data/modelFragments';
import { modelPageTemplate } from '@/lib/templates/modelPage';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function modelFaqHtml(path: string): string | undefined {
  const extras = modelExtras(path) as { faq: { question: string; answerHtml: string }[] } | null;
  if (!extras) return undefined;
  const own = extras.faq.map(
    (item) => `<details class="imk-faq__item"><summary><span>${esc(item.question)}</span></summary><div class="imk-faq__a"><p>${item.answerHtml}</p></div></details>`,
  );
  return [...own, ...modelShared(modelPageTemplate('main').sharedFrom!).questions].join('');
}
