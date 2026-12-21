// A service, list or landing page as on https://imkatconstruction.com: the Elementor root of the page, then its sections
// in order. A section is one of its family's components (components/sections/live/families.ts) or a block many page types
// share (questions, reviews); the content is the page's (lib/data/livePages.ts).
import type { ComponentType } from 'react';
import { CLIENT } from '@/components/sections/client';
import { FAMILIES } from '@/components/sections/live/families';
import type { LiveContext, SectionProps } from '@/components/sections/live/context';
import FaqSection, { type FaqItem } from '@/components/sections/shared/FaqSection';
import LiveFaq, { type LiveFaqIds } from '@/components/sections/shared/LiveFaq';
import LiveReviews from '@/components/sections/shared/LiveReviews';
import ReviewsWall from '@/components/sections/shared/ReviewsWall';
import { withCardEdits } from '@/lib/data/eventEdits';
import { getLivePage } from '@/lib/data/livePages';
import type { Faq } from '@/lib/data/faq';
import { getSite, siteOf, withSiteRating } from '@/lib/data/sites';
import { attr as parseAttr, decode } from '@/lib/html/elements';
import { esc } from '@/lib/render/cityWidgets';
import { polishHtml } from '@/lib/render/polish';
import { fixRetirement } from '@/lib/seo';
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

export default function LivePageTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const page = getLivePage(path);
  if (!page) throw new Error(`LivePageTemplate: no page at ${path}`);
  const site = getSite(siteOf(path));
  const own = { ...FAMILIES.common, ...FAMILIES[page.family] };
  // the data already has the Nevada copy and the office's own links (scripts/livepages/page-html.mjs); an office page's
  // folder ("san-jose") leads its "See all projects" to the office's list
  const options = { site: path.split('/')[1] ?? '', wpBase, reno: site.id === 'reno' };
  const c: LiveContext = {
    polish: (html, eager) => polishHtml(withCardEdits(html), { ...options, eager }),
    rating: (figure, label) => withSiteRating(site, figure, label),
    reviews: same,
    classOf: () => undefined,
    hrefOf: (href) => decode(parseAttr(polishHtml(`<a href="${esc(href)}"></a>`, options), 'href') ?? esc(href)),
    idOf: (id) => page.ids?.[id] ?? id.split('-')[0]!,
    clsOf: (id) => page.classes?.[id],
    settingsOf: (id) => page.settings?.[id],
    has: (id) => !!page.parts?.includes(id),
    anchorOf: (id) => page.anchors?.[id],
    styleOf: (id) => page.styles?.[id],
    orderOf: (id) => page.moved?.[id],
  };
  return (
    <>
      {page.style && <style id="elementor-frontend-inline-css" dangerouslySetInnerHTML={{ __html: page.style }} />}
      <div className={page.root.cls} data-elementor-id={page.root.id} data-elementor-post-type={page.root.postType} data-elementor-type={page.root.type} data-imk-custom={page.root.custom}>
        {page.order.map((name) => {
          // "split-2": the second one of the page
          const kind = name.replace(/-\d+$/, '');
          const Section = (SHARED[kind as keyof typeof SHARED] ?? (kind.startsWith('client/') ? CLIENT[kind.slice(7)] : own[name])) as ComponentType<Shared<unknown>> | undefined;
          if (!Section) throw new Error(`components/sections/${page.family}: no component for section "${name}" (${path})`);
          return <Section key={name} s={page.sections[name]} c={c} site={site} />;
        })}
      </div>
    </>
  );
}
