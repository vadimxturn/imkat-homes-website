// The containers and widgets of the live page components (written by scripts/live-pages.py): those of the city pages
// (components/sections/city-live/widgets.tsx) with the classes every widget of a kind has filled in, and with what a
// page has of its own (ids, classes, settings) taken from the context.
import { Children, isValidElement, type ReactNode } from 'react';
import * as W from '@/components/sections/city-live/widgets';
import * as draw from '@/lib/render/liveBlocks';
import type { LinkTo } from '@/types/cityPageWidgets';
import type { DividerData, LandingReviewsData } from '@/types/liveBlocks';
import type { LiveContext } from './context';

interface NodeProps {
  id: string;
  settings?: string;
  c: LiveContext;
}

const CHILD = 'e-con-full e-flex e-con e-child';

/** The parts of a container, in the page's own order if it has one */
function inOrder(children: ReactNode, order: string[] | undefined): ReactNode {
  if (!order) return children;
  const place = (part: ReactNode) => (isValidElement<{ id: string }>(part) ? order.indexOf(part.props.id) : -1);
  return Children.toArray(children).sort((a, b) => place(a) - place(b));
}

interface BoxProps extends NodeProps {
  cls?: string;
  anchor?: string;
  /** The container is a link */
  to?: LinkTo;
  /** Where Elementor's script puts the background video of `settings`: a YouTube one ("embed") or a file */
  video?: 'embed' | 'hosted';
  children?: ReactNode;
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
export function Box({ id, cls = CHILD, settings, anchor, to, video, c, children }: BoxProps) {
  return (
    <W.Box id={c.idOf(id)} to={to && { ...to, href: c.hrefOf(to.href) }} cls={c.clsOf(id) ?? cls} settings={c.settingsOf(id) ?? settings} anchor={(c.anchorOf(id) ?? anchor) || undefined}>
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
      data-settings={c.settingsOf(id) ?? settings}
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

interface WidgetProps {
  id: string;
  cls: string;
  settings?: string;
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
      data-settings={c.settingsOf(id) ?? settings}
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
    const { id, cls, whole, settings, c, ...rest } = props as Props & WidgetProps;
    const own = c.clsOf(id) ?? whole ?? `${cls ? `${cls} ` : ''}elementor-widget elementor-widget-${type}`;
    return Widget({ ...rest, id: c.idOf(id), cls: own, settings: c.settingsOf(id) ?? settings, c } as unknown as P);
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

/** A block WordPress drew (types/liveBlocks.ts) */
const block = <D,>(html: (d: D) => string, type = 'shortcode') => live((p: W.WidgetProps<D>) => W.widget(type, html(p.d), p), type);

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
