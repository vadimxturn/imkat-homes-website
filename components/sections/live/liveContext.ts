// What the live containers and widgets get besides their data (LiveContext), made from a page's own ids, classes and
// settings, for the templates that draw with them (LivePageTemplate, LandingTemplate, OfficeHomeTemplate).
import type { LiveContext } from '@/components/sections/live/context';
import { withCardEdits } from '@/lib/data/eventEdits';
import type { SiteSettings } from '@/types/site';
import { withSiteRating } from '@/lib/data/sites';
import { attr as parseAttr, decode } from '@/lib/html/elements';
import { esc } from '@/lib/render/cityWidgets';
import { polishHtml, type PolishOptions } from '@/lib/render/polish';
import type { LivePage } from '@/types/livePage';

type Own = Partial<Pick<LivePage, 'ids' | 'classes' | 'settings' | 'parts' | 'anchors' | 'styles' | 'moved'>>;

const same = (html: string) => html;

/** `localize`: a change every piece of HTML gets first (an office's phone number and links) */
export function liveContext(page: Own, site: SiteSettings, options: Omit<PolishOptions, 'eager'>, localize: (html: string) => string = same): LiveContext {
  return {
    polish: (html, eager) => polishHtml(withCardEdits(localize(html)), { ...options, eager }),
    rating: (figure, label) => withSiteRating(site, figure, label),
    reviews: same,
    classOf: () => undefined,
    hrefOf: (href) => decode(parseAttr(polishHtml(localize(`<a href="${esc(href)}"></a>`), options), 'href') ?? esc(href)),
    idOf: (id) => page.ids?.[id] ?? id.split('-')[0]!,
    clsOf: (id) => page.classes?.[id],
    settingsOf: (id) => page.settings?.[id],
    has: (id) => !!page.parts?.includes(id),
    anchorOf: (id) => page.anchors?.[id],
    styleOf: (id) => page.styles?.[id],
    orderOf: (id) => page.moved?.[id],
  };
}
