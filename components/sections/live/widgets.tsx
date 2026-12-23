// The containers and widgets of the live page components (written by scripts/live-pages.py): those of the city pages
// (components/sections/city-live/widgets.tsx) with the classes every widget of a kind has filled in, and with what a
// page has of its own (ids, classes, settings) taken from the context.
import { Children, cloneElement, isValidElement, type CSSProperties, type ReactNode } from 'react';
import * as W from '@/components/sections/city-live/widgets';
import { esc } from '@/lib/render/cityWidgets';
import { linkLabel } from '@/lib/render/polish';
import * as draw from '@/lib/render/liveBlocks';
import type { LinkTo } from '@/types/cityPageWidgets';
import { ArticleBody } from '@/components/sections/post/Article';
import { FaqList as Questions } from '@/components/sections/shared/FaqSection';
import type { ArticleData, DividerData, FaqListData, LandingReviewsData, OffCanvasData, SpacerData, TabsData } from '@/types/liveBlocks';
import type { LiveContext } from './context';

interface NodeProps {
  id: string;
  settings?: string;
  c: LiveContext;
}

const CHILD = 'e-con-full e-flex e-con e-child';

/** An inline style as React wants it: "a:b;c:d" -> { a: 'b', c: 'd' } (a ";" inside url(...) stays) */
function styleOf(css: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const rule of css.split(/;(?![^(]*\))/)) {
    const at = rule.indexOf(':');
    if (at > 0) out[rule.slice(0, at).trim().replace(/-([a-z])/g, (_, l: string) => l.toUpperCase())] = rule.slice(at + 1).trim();
  }
  return out as CSSProperties;
}

/** The page's own settings of an element ('': none), else the component's */
const settingsOf = (c: LiveContext, id: string, settings?: string) => (c.settingsOf(id) ?? settings) || undefined;

/** The parts of a container, in the page's own order if it has one */
function inOrder(children: ReactNode, order: string[] | undefined): ReactNode {
  if (!order) return children;
  const place = (part: ReactNode) => (isValidElement<{ id: string }>(part) ? order.indexOf(part.props.id) : -1);
  return Children.toArray(children).sort((a, b) => place(a) - place(b));
}

interface BoxProps extends NodeProps {
  /** The container's tag, when Elementor drew it as a <section> */
  as?: 'section';
  cls?: string;
  anchor?: string;
  /** The container is a link */
  to?: LinkTo;
  /** Where Elementor's script puts the background video of `settings`: a YouTube one ("embed") or a file */
  video?: 'embed' | 'hosted';
  /** A link with no words: named after the page it opens, as lib/seo.js names such links on the stored pages */
  bare?: boolean;
  /** The container's own inline style, as on the live page */
  css?: string;
  /** Set by Tabs: the container is tab `index` (from 1) of the tabs numbered `number` */
  tab?: { number: string; index: number };
  children?: ReactNode;
}

/** What makes a container a tab: Elementor's ids, its place, and "e-active" on the open one */
function tabOf(tab: BoxProps['tab']): { more?: Record<string, string | CSSProperties>; lead?: string } {
  if (!tab) return {};
  const at = `${tab.number}${tab.index}`;
  const more = {
    'aria-labelledby': `e-n-tab-title-${at}`,
    'data-tab-index': String(tab.index),
    id: `e-n-tab-content-${at}`,
    role: 'tabpanel',
    style: { '--n-tabs-title-order': tab.index } as CSSProperties,
  };
  return { more, lead: tab.index === 1 ? 'e-active' : undefined };
}

const VIDEO = {
  embed: (
    <div className="elementor-background-video-container">
      <div className="elementor-background-video-embed" role="presentation" />
    </div>
  ),
  hosted: (
    <div className="elementor-background-video-container">
      <video autoPlay className="elementor-background-video-hosted" loop muted playsInline role="presentation" />
    </div>
  ),
};

/** A container; `cls` when it is not a plain full-width flex box inside another */
export function Box({ id, as, cls = CHILD, settings, anchor, to, video, bare, css, tab, c, children }: BoxProps) {
  const href = to && c.hrefOf(to.href);
  const tabbed = tabOf(tab);
  const lead = tabbed.lead;
  const style = (c.styleOf(id) ?? css) || undefined;
  const more = style ? { ...tabbed.more, style: styleOf(style) } : tabbed.more;
  const label = bare && href ? linkLabel(href) : undefined;
  return (
    <W.Box
      id={c.idOf(id)}
      as={as}
      to={to && { ...to, href: href! }}
      cls={c.clsOf(id) ?? cls}
      settings={settingsOf(c, id, settings)}
      anchor={(c.anchorOf(id) ?? anchor) || undefined}
      lead={lead}
      more={label ? { ...more, 'aria-label': label } : more}
    >
      {video && VIDEO[video]}
      {inOrder(children, c.orderOf(id))}
    </W.Box>
  );
}

/** Elementor's carousel: one slide per child; the page script (app.js) turns it */
export function Carousel({ id, cls = '', settings, c, children }: NodeProps & { cls?: string; children?: ReactNode }) {
  const slides = Children.toArray(inOrder(children, c.orderOf(id)));
  return (
    <div
      className={`elementor-element elementor-element-${c.idOf(id)} ${c.clsOf(id) ?? cls}`}
      data-e-type="widget"
      data-element_type="widget"
      data-id={c.idOf(id)}
      data-settings={settingsOf(c, id, settings)}
      data-widget_type="nested-carousel.default"
    >
      <div aria-label="Carousel" aria-roledescription="carousel" className="e-n-carousel swiper" dir="ltr" role="region">
        <div aria-live="off" className="swiper-wrapper">
          {slides.map((slide, i) => (
            <div aria-label={`${i + 1} of ${slides.length}`} aria-roledescription="slide" className="swiper-slide" data-slide={i + 1} key={i} role="group">
              {slide}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** A section of Elementor's older layout: its columns side by side */
export function Section({ id, cls, settings, c, children }: NodeProps & { cls: string; children?: ReactNode }) {
  return (
    <section
      className={`elementor-section elementor-top-section elementor-element elementor-element-${c.idOf(id)} ${c.clsOf(id) ?? cls}`}
      data-e-type="section"
      data-element_type="section"
      data-id={c.idOf(id)}
      data-settings={settingsOf(c, id, settings)}
    >
      <div className="elementor-container elementor-column-gap-default">{inOrder(children, c.orderOf(id))}</div>
    </section>
  );
}

/** A column of a Section; `cls` starts with its width (elementor-col-N) */
export function Column({ id, cls, settings, c, children }: NodeProps & { cls: string; children?: ReactNode }) {
  const [width, ...rest] = (c.clsOf(id) ?? cls).split(' ');
  return (
    <div
      className={`elementor-column ${width} elementor-top-column elementor-element elementor-element-${c.idOf(id)}${rest.length ? ` ${rest.join(' ')}` : ''}`}
      data-e-type="column"
      data-element_type="column"
      data-id={c.idOf(id)}
      data-settings={settingsOf(c, id, settings)}
    >
      <div className="elementor-widget-wrap elementor-element-populated">{inOrder(children, c.orderOf(id))}</div>
    </div>
  );
}

/** A panel that slides in when a button on the page opens it (Elementor's off-canvas; its script runs it) */
export function OffCanvas({ id, cls = '', settings, d, c, children }: NodeProps & { cls?: string; d: OffCanvasData; children?: ReactNode }) {
  const own = c.idOf(id);
  return (
    <div
      className={`elementor-element elementor-element-${own} ${c.clsOf(id) ?? cls}`}
      data-e-type="widget"
      data-element_type="widget"
      data-id={own}
      data-settings={settingsOf(c, id, settings)}
      data-widget_type="off-canvas.default"
    >
      <div aria-hidden="true" aria-label={d.label} aria-modal="true" className="e-off-canvas" data-delay-child-handlers="true" id={`off-canvas-${own}`} inert role="dialog">
        <div className="e-off-canvas__overlay" />
        <div className="e-off-canvas__main">
          <div className="e-off-canvas__content">{inOrder(children, c.orderOf(id))}</div>
        </div>
      </div>
    </div>
  );
}

const TABS_LABEL = 'Tabs. Open items with Enter or Space, close with Escape and navigate using the Arrow keys.';

/** Elementor's tabs: a title per tab, and a container (child) per tab; its script switches them */
export function Tabs({ id, cls = '', settings, d, c, children }: NodeProps & { cls?: string; d: TabsData; children?: ReactNode }) {
  const titles = d.titles
    .map((t, i) => {
      const at = `${d.number}${i + 1}`;
      return (
        `<button id="e-n-tab-title-${at}" data-tab-title-id="e-n-tab-title-${at}" class="e-n-tab-title" aria-selected="${i ? 'false' : 'true'}" data-tab-index="${i + 1}" ` +
        `role="tab" tabindex="${i ? '-1' : '0'}" aria-controls="e-n-tab-content-${at}" style="--n-tabs-title-order: ${i + 1};"><span class="e-n-tab-title-text">${esc(t)}</span></button>`
      );
    })
    .join('');
  const panels = Children.toArray(inOrder(children, c.orderOf(id))).map((p, i) => (isValidElement<BoxProps>(p) ? cloneElement(p, { tab: { number: d.number, index: i + 1 } }) : p));
  return (
    <div
      className={`elementor-element elementor-element-${c.idOf(id)} ${c.clsOf(id) ?? cls}`}
      data-e-type="widget"
      data-element_type="widget"
      data-id={c.idOf(id)}
      data-settings={settingsOf(c, id, settings)}
      data-widget_type="nested-tabs.default"
    >
      <div aria-label={TABS_LABEL} className="e-n-tabs" data-widget-number={d.number}>
        <div className="e-n-tabs-heading" dangerouslySetInnerHTML={{ __html: titles }} role="tablist" />
        <div className="e-n-tabs-content">{panels}</div>
      </div>
    </div>
  );
}

interface WidgetProps {
  id: string;
  cls: string;
  settings?: string;
  anchor?: string;
}

/** A block saved in WordPress (`template`: its number) that several pages show; `boxed`: in Elementor's older inner box */
export function Template({ id, cls = '', settings, template, boxed, c, children }: NodeProps & { cls?: string; template: string; boxed?: boolean; children?: ReactNode }) {
  const saved = (
    <div className={`elementor elementor-${template}`} data-elementor-id={template} data-elementor-post-type="elementor_library" data-elementor-type="container">
      {inOrder(children, c.orderOf(id))}
    </div>
  );
  return (
    <div
      className={`elementor-element elementor-element-${c.idOf(id)} ${c.clsOf(id) ?? cls}`}
      data-e-type="widget"
      data-element_type="widget"
      data-id={c.idOf(id)}
      data-settings={settingsOf(c, id, settings)}
      data-widget_type="template.default"
    >
      {boxed ? (
        <div className="elementor-widget-container">
          <div className="elementor-template">{saved}</div>
        </div>
      ) : (
        saved
      )}
    </div>
  );
}

/** A widget of the city pages; `cls`: its classes before "elementor-widget", `whole`: all of them, where they end otherwise */
function live<P extends WidgetProps>(Widget: (props: P) => ReactNode, type: string) {
  type Props = Omit<P, 'c' | 'cls'> & { c: LiveContext; cls?: string; whole?: string };
  return function LiveWidget(props: Props) {
    const { id, cls, whole, settings, anchor, c, ...rest } = props as Props & WidgetProps;
    const own = c.clsOf(id) ?? whole ?? `${cls ? `${cls} ` : ''}elementor-widget elementor-widget-${type}`;
    return Widget({ ...rest, id: c.idOf(id), cls: own, settings: settingsOf(c, id, settings), anchor: (c.anchorOf(id) ?? anchor) || undefined, c } as unknown as P);
  };
}

export const Text = live(W.Text, 'text-editor');
export const Heading = live(W.Heading, 'heading');
export const Image = live(W.Image, 'image');
export const Button = live(W.Button, 'button');
export const IconList = live(W.IconList, 'icon-list');
export const Counter = live(W.Counter, 'counter');
export const IconBox = live(W.IconBox, 'icon-box');
export const Icon = live(W.Icon, 'icon');
export const HtmlBlock = live(W.HtmlBlock, 'html');
export const Reviews = live(W.Reviews, 'shortcode');
export const Models = live(W.Models, 'shortcode');
export const ProjectGrid = live(W.ProjectGrid, 'shortcode');
export const CityProjects = live(W.CityProjects, 'shortcode');
export const Accordion = live(W.Accordion, 'n-accordion');
export const Calculator = live(W.Calculator, 'shortcode');
export const CityDirectory = live(W.CityDirectory, 'shortcode');
export const GoogleMap = live(W.GoogleMap, 'google_maps');

export const Form = live(W.Form, 'form');

/** A block WordPress drew (types/liveBlocks.ts); `html` gets the widget's id too */
const block = <D,>(html: (d: D, id: string) => string, type = 'shortcode') => live((p: W.WidgetProps<D>) => W.widget(type, html(p.d, p.id), p), type);

export const ModelFilter = block(draw.modelFilter);
export const ModelTabs = block(draw.modelTabs);
export const ModelCards = block(draw.modelCards);
export const FloorPlans = block(draw.floorPlans);
export const FeaturedProject = block(draw.featuredProject);
export const ProjectList = block(draw.projectList);
export const Posts = block(draw.posts);
export const PostFilter = block(draw.postFilter);
export const Packages = block(draw.packages);
export const LandingReviews = block<LandingReviewsData>(draw.landingReviews);
export const Note = block(draw.note);
export const Divider = block<DividerData>(draw.divider, 'divider');
export const CityLinks = block(draw.cityLinks, 'posts');
export const Spacer = block<SpacerData>(draw.spacer, 'spacer');
export const Countdown = block(draw.countdown, 'countdown');
export const Rating = block(draw.rating, 'rating');
export const NavMenu = block(draw.navMenu, 'nav-menu');
export const Events = block(draw.events);

/** The client's questions inside an Elementor accordion widget (office questions pages) */
export const FaqList = live(function FaqList({ id, cls, settings, anchor, d, c }: W.WidgetProps<FaqListData>) {
  return (
    <div className={`elementor-element elementor-element-${id} ${cls}`} data-e-type="widget" data-element_type="widget" data-id={id} data-settings={settings} data-widget_type="nested-accordion.default" id={anchor}>
      <Questions items={d.items} answer="html" polish={(html) => c.polish(html, 0)} />
    </div>
  );
}, 'n-accordion');
export const BlogSlider = block(draw.blogSlider);
export const CityRegion = block(draw.cityRegion);
export const OfficeCities = block(draw.officeCities);
export const PostInfo = block(draw.postInfo, 'post-info');

/** A post's article, as the post pages draw it (components/sections/post/Article.tsx) */
export const Article = live(function Article({ id, cls, settings, anchor, d, c }: W.WidgetProps<ArticleData>) {
  return (
    <div className={`elementor-element elementor-element-${id} ${cls}`} data-e-type="widget" data-element_type="widget" data-id={id} data-settings={settings} data-widget_type="shortcode.default" id={anchor}>
      <div className="elementor-shortcode">
        <ArticleBody nav={d.nav} bodyHtml={d.bodyHtml} polish={(html) => c.polish(html, 0)} />
      </div>
    </div>
  );
}, 'shortcode');
