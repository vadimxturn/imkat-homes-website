// The containers and widget wrappers of WordPress's Elementor layouts. Captured pages are styled by Elementor CSS
// that targets these classes and data-ids, so converted templates keep them until that CSS is replaced
// (docs/rebuild-plan.md, stage 4). One place builds them, so the rest of the code never repeats Elementor's markup.
// Containers start without "e-lazyloaded": the page script adds it as each section comes near, which lets its
// background photo load (components/WpPage.tsx, PHOTOS_ON_SCROLL).
import type { ReactNode } from 'react';

interface ContainerProps {
  id: string;
  /** "full" fills its parent; "boxed" holds its content in an inner box */
  layout?: 'full' | 'boxed';
  level?: 'parent' | 'child';
  /** Extra classes, such as "elementor-hidden-mobile" */
  extra?: string[];
  /** Elementor's own settings of the container, as captured */
  settings?: string;
  /** A background photo in place of the one in the page's styles */
  backgroundPhoto?: string;
  /** Flex box (default) or grid */
  display?: 'flex' | 'grid';
  /** The element: some layouts draw their top containers as <section> */
  as?: 'div' | 'section';
  children?: ReactNode;
}

export function Container({ id, layout = 'full', level = 'child', extra = [], settings, backgroundPhoto, display = 'flex', as: Tag = 'div', children }: ContainerProps) {
  const box = `e-${display}`;
  const classes = ['elementor-element', `elementor-element-${id}`, ...(layout === 'full' ? ['e-con-full', ...extra, box] : [...extra, box, 'e-con-boxed']), 'e-con', `e-${level}`];
  return (
    <Tag className={classes.join(' ')} data-e-type="container" data-element_type="container" data-id={id} data-settings={settings} style={backgroundPhoto ? { backgroundImage: `url('${backgroundPhoto}')` } : undefined}>
      {layout === 'boxed' ? <div className="e-con-inner">{children}</div> : children}
    </Tag>
  );
}

interface WidgetProps {
  id: string;
  /** Widget name: "heading", "shortcode", "text-editor" … */
  type: string;
  /** Classes before "elementor-widget", such as an alignment */
  extra?: string[];
  /** Classes after the widget's own one */
  after?: string[];
  /** Elementor's own settings of the widget, as captured */
  settings?: string;
  /** The element's id attribute, when the page links to it */
  domId?: string;
  children?: ReactNode;
  html?: string;
}

export function Widget({ id, type, extra = [], after = [], settings, domId, children, html }: WidgetProps) {
  const className = ['elementor-element', `elementor-element-${id}`, ...extra, 'elementor-widget', `elementor-widget-${type}`, ...after].join(' ');
  const props = { className, 'data-e-type': 'widget', 'data-element_type': 'widget', 'data-id': id, 'data-settings': settings, 'data-widget_type': `${type}.default`, id: domId };
  return html === undefined ? <div {...props}>{children}</div> : <div {...props} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** A shortcode widget: WordPress output inside "elementor-shortcode" */
export function Shortcode({ id, extra, settings, domId, children }: { id: string; extra?: string[]; settings?: string; domId?: string; children: ReactNode }) {
  return (
    <Widget id={id} type="shortcode" extra={extra} settings={settings} domId={domId}>
      <div className="elementor-shortcode">{children}</div>
    </Widget>
  );
}

interface HeadingProps {
  id: string;
  level?: 'h1' | 'h2' | 'h3';
  /** "theme-post-title" for a post's title */
  type?: string;
  extra?: string[];
  after?: string[];
  children: ReactNode;
}

/** A heading widget */
export function Heading({ id, level: Tag = 'h2', type = 'heading', extra, after, children }: HeadingProps) {
  return (
    <Widget id={id} type={type} extra={extra} after={after}>
      <Tag className="elementor-heading-title elementor-size-default">{children}</Tag>
    </Widget>
  );
}

/** A list item with its icon, as Elementor's icon-list widget draws it */
export function IconListItem({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <li className="elementor-icon-list-item">
      <span className="elementor-icon-list-icon" dangerouslySetInnerHTML={{ __html: icon }} />
      <span className="elementor-icon-list-text">{children}</span>
    </li>
  );
}

/** A link styled as an Elementor button */
export function ButtonLink({ href, label, newTab, rel }: { href?: string; label: ReactNode; newTab?: boolean; rel?: string }) {
  return (
    <a
      className={href ? 'elementor-button elementor-button-link elementor-size-sm' : 'elementor-button elementor-size-sm'}
      href={href}
      rel={rel}
      role={href ? undefined : 'button'}
      target={newTab ? '_blank' : undefined}
    >
      <span className="elementor-button-content-wrapper">
        <span className="elementor-button-text">{label}</span>
      </span>
    </a>
  );
}
