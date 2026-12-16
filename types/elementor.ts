// A piece of an Elementor layout as data: sections, columns, containers and widgets, each with the id and classes
// Elementor's CSS styles it by. Widgets whose content matters to an editor are typed; the rest keep their HTML.
import type { Form } from './form';

export type WidgetContent =
  | { kind: 'heading'; tag: string; classes: string[]; html: string }
  | { kind: 'text'; html: string }
  | { kind: 'button'; href: string; text: string; size: string; icon?: string }
  | { kind: 'form'; form: Form }
  /** Other widgets (image, video ...): their HTML as written */
  | { kind: 'html'; html: string };

interface NodeBase {
  id: string;
  /** The element's classes, in order */
  classes: string[];
  /** Elementor's own settings of the element, as written */
  settings?: string;
}

export type ElementorNode =
  | (NodeBase & { kind: 'section'; gap: string; children: ElementorNode[] })
  | (NodeBase & { kind: 'column'; children: ElementorNode[] })
  | (NodeBase & { kind: 'container'; tag: 'div' | 'a'; href?: string; boxed: boolean; children: ElementorNode[] })
  /** type: Elementor's widget type as written in data-widget_type ("form.default", "global.default") */
  | (NodeBase & { kind: 'widget'; type: string; content: WidgetContent });

/** An Elementor popup: its settings and its layout */
export interface ElementorPopup {
  popupId: string;
  settings: string;
  children: ElementorNode[];
}
