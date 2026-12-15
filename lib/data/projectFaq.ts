// The questions a main-site project page shows (its own, then the common ones), as HTML for the page's FAQPage
// structured data (lib/seo.js faqSchema), so the search data lists exactly the questions on the page.
import { projectExtras } from '@/lib/buyerPages';
import { projectShared } from '@/lib/data/projectFragments';
import { projectPageTemplate } from '@/lib/templates/projectPage';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function projectFaqHtml(path: string, paths: Set<string>): string | undefined {
  const extras = projectExtras(path, paths) as { faq: { question: string; answerHtml: string }[] } | null;
  if (!extras) return undefined;
  const own = extras.faq.map(
    (item) => `<details class="imk-faq__item"><summary><span>${esc(item.question)}</span></summary><div class="imk-faq__a"><p>${item.answerHtml}</p></div></details>`,
  );
  return [...own, ...projectShared(projectPageTemplate('main').sharedFrom!).questions].join('');
}
