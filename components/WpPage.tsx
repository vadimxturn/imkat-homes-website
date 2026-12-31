import { pageHtml, getShell, SITE_URL } from '@/lib/content';
import { fixRetirement, localMedia } from '@/lib/seo';
import { linkSvgs } from '@/lib/svg';
import { responsive, lazyImages, MENU } from '@/lib/images';
import { cssHref, heroPhotos, lightInline } from '@/lib/backgrounds';
import { named, polishHtml } from '@/lib/render/polish';
import type { PageRecord, Shell } from '@/types/content';
import PageAssets from '@/components/layout/PageAssets';
import { SiteFooter, SiteHeader } from '@/components/layout/SiteChrome';
import Popups from '@/components/layout/Popups';
import StructuredData from '@/components/seo/StructuredData';
import CityTemplate from '@/components/templates/CityTemplate';
import PostTemplate from '@/components/templates/PostTemplate';
import ProjectTemplate from '@/components/templates/ProjectTemplate';
import EventTemplate from '@/components/templates/EventTemplate';
import ClientEventTemplate from '@/components/templates/ClientEventTemplate';
import ModelTemplate from '@/components/templates/ModelTemplate';
import PackageTemplate from '@/components/templates/PackageTemplate';
import ClientPackageTemplate from '@/components/templates/ClientPackageTemplate';
import LivePageTemplate from '@/components/templates/LivePageTemplate';
import LandingTemplate from '@/components/templates/LandingTemplate';
import OfficeHomeTemplate from '@/components/templates/OfficeHomeTemplate';
import { officeHeroSource } from '@/lib/data/officeHomes';
import { getLanding } from '@/lib/data/landings';
import { landingHeroSource } from '@/lib/data/landingBlocks';
import { getSite } from '@/lib/data/sites';
import { getCityPage } from '@/lib/data/cityPages';
import { isClientDesign } from '@/lib/clientDesign';
import { getModel, modelHeroSource } from '@/lib/data/models';
import { phoneDashed, phonePatterns } from '@/lib/text/phone';
import type { PageTemplateRef } from '@/types/content';
import { officeLocalizer } from '@/lib/localSites';
import { arizonaCopy } from '@/lib/text/arizona.mjs';

// The components that draw the page types built from data
const TEMPLATES: Record<PageTemplateRef['type'], typeof CityTemplate> = { city: CityTemplate, post: PostTemplate, project: ProjectTemplate, event: EventTemplate, eventClient: ClientEventTemplate, model: ModelTemplate, package: PackageTemplate, packageClient: ClientPackageTemplate, live: LivePageTemplate, landing: LandingTemplate, officeHome: OfficeHomeTemplate };
// Templates whose hero photo is a background in the page styles: the captured hero, to find that photo and preload it
const HERO_SOURCE: Partial<Record<PageTemplateRef['type'], (path: string) => string>> = {
  landing: (p) => landingHeroSource(getLanding(p)!),
  officeHome: officeHeroSource,
};

const shell: Shell = getShell();
// Elementor hides the background photos of sections further down until a script marks them as loaded. PHOTOS_ON_SCROLL
// does that just before a section comes into view, so a phone does not download the whole page's photos at once.
// Popups are marked from the start: the browser skips their photos while they are closed.
const showPhotos = (html: string) => html.replace(/class="((?:[^"]* )?e-con(?: [^"]*)?)"/g, (all: string, c: string) => (/(^| )e-lazyloaded( |$)/.test(c) ? all : `class="${c} e-lazyloaded"`));
const PHOTOS_ON_SCROLL = `(function(){var s=[].slice.call(document.querySelectorAll('.wp-page .e-con.e-parent,.wp-footer .e-con.e-parent')).filter(function(e){return !e.parentElement.closest('.e-con.e-parent')});
function show(e){e.classList.add('e-lazyloaded');[].forEach.call(e.querySelectorAll('.e-con.e-parent'),function(c){c.classList.add('e-lazyloaded')})}
if(!('IntersectionObserver' in window)){document.documentElement.classList.add('imk-loaded');return s.forEach(show)}
var o=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){show(x.target);o.unobserve(x.target)}})},{rootMargin:'800px 0px'});
s.forEach(function(e){o.observe(e)});addEventListener('beforeprint',function(){s.forEach(show)});
function rest(){document.documentElement.classList.add('imk-loaded')}document.readyState==='complete'?rest():addEventListener('load',rest)})()`;

// the Reno menu is a popup with a call button
const [MAIN, RENO] = [getSite('main').phone, getSite('reno').phone];
const MAIN_PHONE = phonePatterns(MAIN);
const officeNumber = (html: string): string => html.replace(MAIN_PHONE.dashed, phoneDashed(RENO)).replace(MAIN_PHONE.display, RENO.display);

function popupMarkup(id: string, content: string): string {
  // popups and page forms reuse the same field ids, and a label works on the first match in the page: without
  // this, tapping an option in one form ticks it in another. Text field ids stay, the form CSS uses them.
  const html = content.replace(/(\s(?:id|for)=["'])(form-field-[\w-]+-\d+["'])/g, `$1popup-${id}-$2`);
  return (
    `<div class="dialog-widget dialog-lightbox-widget dialog-type-buttons dialog-type-lightbox elementor-popup-modal" id="elementor-popup-modal-${id}" aria-modal="true" role="document" tabindex="0" style="display:none">` +
    `<div class="dialog-widget-content dialog-lightbox-widget-content animated">` +
    `<a role="button" tabindex="0" aria-label="Close" href="#" class="dialog-close-button dialog-lightbox-close-button"><i class="eicon-close"></i></a>` +
    `<div class="dialog-header dialog-lightbox-header"></div>` +
    `<div class="dialog-message dialog-lightbox-message">${showPhotos(html)}</div>` +
    `<div class="dialog-buttons-wrapper dialog-lightbox-buttons-wrapper"></div></div></div>`
  );
}

interface WpPageProps {
  page: PageRecord;
  /** HTML to show instead of the page's own (a page built in code, like /garage-conversion/) */
  html?: string;
}

/**
 * Renders one page exactly as designed in WordPress/Elementor:
 * the page's own header variant, markup, footer and the stylesheets it used on the live site.
 * The page body is still captured HTML; header, footer, popups, styles and structured data are components
 * (docs/rebuild-plan.md, stage 1).
 */
export default function WpPage({ page, html: htmlOverride }: WpPageProps) {
  const reno = page.site === 'reno' || /^extra:\/reno\//.test(page.id);
  // the site's number, for public/wp/js/site-extra.js (it cannot read content/settings/sites.json)
  // a city page on an office site (lib/regions.mjs): the office's number
  const office = !reno && (page as { office?: string }).office ? officeLocalizer((page as { office?: string }).office!)?.site : undefined;
  const phone = reno ? RENO : office ? { ...MAIN, display: office.phone as string, e164: `+1${office.tel as string}` } : MAIN;
  // a page built in code brings its own HTML, whatever page its record was taken from
  const template = htmlOverride === undefined ? page.template : undefined;
  const Template = template && TEMPLATES[template.type];
  // a page of the Phoenix office: the shared pieces added while polishing (reviews, questions) in Arizona words too
  const arizona = /^extra:\/phoenix\//.test(page.id) || (page as { office?: string }).office === 'phoenix';
  const polished = template ? '' : polishHtml(htmlOverride ?? pageHtml(page.id), { site: page.site, wpBase: page.wpBase, reno });
  const html = arizona ? arizonaCopy(polished) : polished;
  const globalCss = page.globalCss || '/wp/css/global.css';
  // most templates' hero is a real <img> that the browser finds by itself. The hero of a live city or model page is a
  // background in its post styles
  const liveCopy = (template?.type === 'city' && !isClientDesign(template.path) && getCityPage(template.path)) || template?.type === 'live';
  const model = template?.type === 'model' ? getModel(template.path) : undefined;
  const heroSource = model?.live ? modelHeroSource(model) : liveCopy
    ? polishHtml(pageHtml(page.id), { site: page.site, wpBase: page.wpBase, reno })
    : template ? HERO_SOURCE[template.type]?.(template.path) : html;
  const [heroPhone, heroDesktop] = heroSource ? heroPhotos([globalCss, ...page.css, '/wp/css/custom.css', '/wp/css/site-extra.css'], heroSource, page.bodyClass) : [];
  // app.js adds this class to the header after load; having it from the start stops the page from jumping
  const header = named(responsive(shell.parts[page.header] || shell.parts.h959 || '', MENU)).replace(/\bshe-header-yes\b(?! she-header-transparent-yes)/g, 'she-header-yes she-header-transparent-yes');
  const footer = lightInline(lazyImages(named(linkSvgs(shell.parts[page.footer] || shell.parts.f759 || '')), 0));
  // only the popups this page can open, like the live WordPress page
  const popups = named(
    (page.popups || Object.keys(shell.popups))
      .filter((id) => shell.popups[id])
      .map((id) => popupMarkup(id.split(':').pop()!, linkSvgs(reno ? officeNumber(shell.popups[id]!) : shell.popups[id]!)))
      .join(''),
  );
  return (
    <>
      <PageAssets heroPhone={heroPhone} heroDesktop={heroDesktop} css={page.css} globalCss={globalCss} bodyClass={page.bodyClass} />
      <SiteHeader html={header} />
      {Template ? (
        <main id="content" className="wp-page" data-body-class={page.bodyClass} data-wp-base={page.wpBase || '/wp'} data-phone={phone.display} data-tel={phone.e164}>
          <Template path={template.path} wpBase={page.wpBase || '/wp'} />
        </main>
      ) : (
        <main id="content" className="wp-page" data-body-class={page.bodyClass} data-wp-base={page.wpBase || '/wp'} data-phone={phone.display} data-tel={phone.e164} dangerouslySetInnerHTML={{ __html: html }} />
      )}
      <SiteFooter html={footer} />
      <script dangerouslySetInnerHTML={{ __html: PHOTOS_ON_SCROLL }} />
      <Popups html={popups} />
      <StructuredData blocks={page.schema.map((s) => fixRetirement(localMedia(s, SITE_URL)))} />
    </>
  );
}
