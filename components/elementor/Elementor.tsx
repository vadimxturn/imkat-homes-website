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
  children: ReactNode;
}

export function Container({ id, layout = 'full', level = 'child', extra = [], settings, children }: ContainerProps) {
  const classes = ['elementor-element', `elementor-element-${id}`, ...(layout === 'full' ? ['e-con-full', ...extra, 'e-flex'] : [...extra, 'e-flex', 'e-con-boxed']), 'e-con', `e-${level}`];
  return (
    <div className={classes.join(' ')} data-e-type="container" data-element_type="container" data-id={id} data-settings={settings}>
      {layout === 'boxed' ? <div className="e-con-inner">{children}</div> : children}
    </div>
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
  children?: ReactNode;
  html?: string;
}

export function Widget({ id, type, extra = [], after = [], children, html }: WidgetProps) {
  const className = ['elementor-element', `elementor-element-${id}`, ...extra, 'elementor-widget', `elementor-widget-${type}`, ...after].join(' ');
  const props = { className, 'data-e-type': 'widget', 'data-element_type': 'widget', 'data-id': id, 'data-widget_type': `${type}.default` };
  return html === undefined ? <div {...props}>{children}</div> : <div {...props} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** A shortcode widget: WordPress output inside "elementor-shortcode" */
export function Shortcode({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Widget id={id} type="shortcode">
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
