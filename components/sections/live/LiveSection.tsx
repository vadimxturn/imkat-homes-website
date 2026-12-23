// One section of a live page by the name its data uses: one of its family's components (components/sections/live/families.ts),
// the client's own (components/sections/client/) or a block many page types share (questions, reviews).
import type { ComponentType } from 'react';
import { CLIENT } from '@/components/sections/client';
import { FAMILIES } from '@/components/sections/live/families';
import type { LiveContext, SectionProps } from '@/components/sections/live/context';
import FaqSection, { type FaqItem } from '@/components/sections/shared/FaqSection';
import LiveFaq, { type LiveFaqIds } from '@/components/sections/shared/LiveFaq';
import LiveReviews from '@/components/sections/shared/LiveReviews';
import ReviewsWall from '@/components/sections/shared/ReviewsWall';
import type { Faq } from '@/lib/data/faq';
import type { getSite } from '@/lib/data/sites';
import { fixRetirement } from '@/lib/seo';
import type { LivePage } from '@/types/livePage';
import type { FaqHead } from '@/types/templates';

type Shared<D> = SectionProps<D> & { site: ReturnType<typeof getSite> };
const same = (text: string) => text;

const SHARED = {
  faq: ({ s, c }: Shared<{ head: FaqHead; items: FaqItem[] }>) => <FaqSection {...s} items={s.items.map((i) => ({ ...i, question: fixRetirement(i.question) }))} answer="html" t={same} href={c.hrefOf} polish={(html) => c.polish(html, 0)} />,
  liveFaq: ({ s, c, site }: Shared<{ ids: LiveFaqIds; faq: Faq; href: string; newTab?: boolean; settings?: string }>) => (
    <LiveFaq ids={s.ids} questions={s.faq} contactHref={c.hrefOf(s.href)} newTab={!!s.newTab} settings={s.settings} site={site} polish={(html) => c.polish(html, 0)} />
  ),
  reviewsWall: ({ s, c }: Shared<{ text: string; noBadge?: boolean }>) => <ReviewsWall text={s.text} badge={!s.noBadge} polish={(html) => c.polish(html, 0)} />,
  /** A script of the page's own between its sections (public/wp/js/app.js runs it) */
  script: ({ s }: Shared<{ code: string }>) => <script type="text/imkat-inline" dangerouslySetInnerHTML={{ __html: s.code }} />,
  liveReviews: ({ s, c, site }: Shared<{ ids: { section: string; widget: string }; text: string; filled?: boolean }>) => (
    <LiveReviews ids={s.ids} text={s.text} filled={!!s.filled} site={site.id} polish={(html) => c.polish(html, 0)} />
  ),
};

export default function LiveSection({ page, name, c, site }: { page: LivePage; name: string; c: LiveContext; site: ReturnType<typeof getSite> }) {
  const own = { ...FAMILIES.common, ...FAMILIES[page.family] };
  // "split-2": the second one of the page
  const kind = name.replace(/-\d+$/, '');
  const Section = (SHARED[kind as keyof typeof SHARED] ?? (kind.startsWith('client/') ? CLIENT[kind.slice(7)] : own[name])) as ComponentType<Shared<unknown>> | undefined;
  if (!Section) throw new Error(`components/sections/${page.family}: no component for section "${name}" (${page.path})`);
  return <Section s={page.sections[name]} c={c} site={site} />;
}
