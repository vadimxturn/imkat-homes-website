// The containers and widgets of the live city layouts (components/sections/city-live/l*/), with Elementor's
// classes, ids and settings exactly as on https://imkatconstruction.com, so its page styles apply unchanged.
// Each widget draws its inside from the page's data (lib/render/cityWidgets.ts) and gets the fixes every page body
// gets (links, photo sizes, lazy photos, the site's Google rating, the Nevada copy): CityPageContext.polish.
import type { CSSProperties, ReactNode } from 'react';
import * as draw from '@/lib/render/cityWidgets';
import { formHtml } from '@/lib/render/form';
import type {
  AccordionData,
  ButtonData,
  CalculatorData,
  CityDirectoryData,
  CityProjectsData,
  CounterData,
  HeadingData,
  Html,
  IconBoxData,
  IconData,
  IconListData,
  ImageData,
  LinkTo,
  ModelsData,
  ProjectGridData,
  ReviewsData,
  MapData,
} from '@/types/cityPageWidgets';
import type { Form as FormData } from '@/types/form';
import type { CityPageContext } from './context';

interface BoxProps {
  id: string;
  /** The container's tag, when Elementor drew it as a <section> */
  as?: 'div' | 'section';
  /** Elementor's classes after "elementor-element elementor-element-<id>", in its order */
  cls: string;
  /** Elementor's settings of the container, as on the live page */
  settings?: string;
  /** The container's id attribute, which links on the page point to (#events) */
  anchor?: string;
  to?: LinkTo;
  /** A class Elementor puts before its own ones (the open tab's "e-active") */
  lead?: string;
  /** Attributes a container has as part of something bigger (a tab of tabs) */
  more?: Record<string, string | CSSProperties>;
  children?: ReactNode;
}

/** An Elementor container; a "boxed" one holds its content in an inner box; with `to` it is a link */
export function Box({ id, as: Tag = 'div', cls, settings, anchor, to, lead, more, children }: BoxProps) {
  const boxed = cls.split(' ').includes('e-con-boxed');
  const attrs = {
    className: `${lead ? `${lead} ` : ''}elementor-element elementor-element-${id} ${cls}`,
    'data-e-type': 'container',
    'data-element_type': 'container',
    'data-id': id,
    'data-settings': settings,
    id: anchor,
    ...more,
  };
  const inside = boxed ? <div className="e-con-inner">{children}</div> : children;
  return to ? (
    <a {...attrs} {...to}>
      {inside}
    </a>
  ) : (
    <Tag {...attrs}>{inside}</Tag>
  );
}

export interface WidgetProps<D> {
  id: string;
  /** Elementor's classes after "elementor-element elementor-element-<id>", in its order */
  cls: string;
  /** Elementor's widget type, when not the usual one of the component */
  wt?: string;
  settings?: string;
  /** The widget's id attribute, which links on the page point to (#adu-cost) */
  anchor?: string;
  /** How many of the widget's photos load at once (the first four of the page do) */
  eager?: number;
  d: D;
  c: CityPageContext;
}

export function widget(type: string, inner: string, { id, cls, wt, settings, anchor, eager = 0, c }: WidgetProps<unknown>) {
  return (
    <div
      id={anchor}
      className={c.classOf(id) ?? `elementor-element elementor-element-${id} ${cls}`}
      data-e-type="widget"
      data-element_type="widget"
      data-id={id}
      data-settings={settings}
      data-widget_type={wt ?? `${type}.default`}
      dangerouslySetInnerHTML={{ __html: c.polish(inner, eager) }}
    />
  );
}

export const Text = (p: WidgetProps<Html>) => widget('text-editor', p.d, p);

/** `copy`: the page title drawn a second time (the phone hero), not a second <h1>; `copyOf`: the same when it says the same.
 *  `ratingLabel`: a heading holding only the Google rating figure, labelled by the next widget */
export function Heading(p: WidgetProps<HeadingData> & { copy?: boolean; copyOf?: HeadingData; ratingLabel?: Html }) {
  const copy = !!p.copy || !!p.d.copy || (p.copyOf !== undefined && p.copyOf.tag === 'h1' && plainText(p.copyOf.html) === plainText(p.d.html));
  const d = p.ratingLabel === undefined ? p.d : { ...p.d, html: p.c.rating(p.d.html, p.ratingLabel) };
  return widget('heading', draw.heading(d, copy), p);
}
export const plainText = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export const Image = (p: WidgetProps<ImageData>) => widget('image', draw.image(p.d), p);
export const Button = (p: WidgetProps<ButtonData>) => widget('button', draw.button(p.d), p);
export const IconList = (p: WidgetProps<IconListData>) => widget('icon-list', draw.iconList(p.d), p);
export const Counter = (p: WidgetProps<CounterData>) => widget('counter', draw.counter(p.d), p);
export const IconBox = (p: WidgetProps<IconBoxData>) => widget('icon-box', draw.iconBox(p.d), p);
export const Icon = (p: WidgetProps<IconData>) => widget('icon', draw.icon(p.d), p);
/** Elementor's HTML widget: the page's own markup and styles */
export const HtmlBlock = (p: WidgetProps<Html>) => widget('html', p.d, p);
export const Reviews = (p: WidgetProps<ReviewsData>) => widget('shortcode', p.c.reviews(draw.reviews()), p);
export const Models = (p: WidgetProps<ModelsData>) => widget('shortcode', draw.models(p.d), p);
export const ProjectGrid = (p: WidgetProps<ProjectGridData>) => widget('shortcode', draw.projectGrid(p.d), p);
export const CityProjects = (p: WidgetProps<CityProjectsData>) => widget('shortcode', draw.cityProjects(p.d), p);
export const Accordion = (p: WidgetProps<AccordionData>) => widget('nested-accordion', draw.accordion(p.d), p);
export const Calculator = (p: WidgetProps<CalculatorData>) => widget('shortcode', draw.calculator(p.d), p);
export const CityDirectory = (p: WidgetProps<CityDirectoryData>) => widget('shortcode', draw.cityDirectory(p.d), p);
export const Form = (p: WidgetProps<FormData>) => widget('form', formHtml(p.d), p);
export const GoogleMap = (p: WidgetProps<MapData>) => widget('google_maps', draw.map(p.d), p);
