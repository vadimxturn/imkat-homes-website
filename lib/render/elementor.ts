// An Elementor layout drawn from its data (types/elementor.ts): sections, columns, containers and widgets with the
// classes, ids and settings Elementor's CSS styles them by
import { formHtml } from '@/lib/render/form';
import type { ElementorNode, ElementorPopup, WidgetContent } from '@/types/elementor';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const opt = (name: string, value?: string) => (value === undefined ? '' : ` ${name}="${esc(value)}"`);

export function widgetContentHtml(c: WidgetContent): string {
  switch (c.kind) {
    case 'heading':
      return `<${c.tag} class="${c.classes.join(' ')}">${c.html}</${c.tag}>`;
    case 'text':
    case 'html':
      return c.html;
    case 'button':
      return (
        `<a class="elementor-button elementor-button-link elementor-size-${c.size}" href="${esc(c.href)}"><span class="elementor-button-content-wrapper">` +
        `${c.icon !== undefined ? `<span class="elementor-button-icon">${c.icon}</span>` : ''}<span class="elementor-button-text">${esc(c.text)}</span></span></a>`
      );
    case 'form':
      return formHtml(c.form);
  }
}

export function nodeHtml(n: ElementorNode): string {
  const common = `class="${n.classes.join(' ')}" data-e-type="${n.kind}" data-element_type="${n.kind}" data-id="${n.id}"${opt('data-settings', n.settings)}`;
  const inside = (list: ElementorNode[]) => list.map(nodeHtml).join('');
  switch (n.kind) {
    case 'section':
      return `<section ${common}><div class="elementor-container ${n.gap}">${inside(n.children)}</div></section>`;
    case 'column':
      return `<div ${common}><div class="elementor-widget-wrap elementor-element-populated">${inside(n.children)}</div></div>`;
    case 'container': {
      const body = n.boxed ? `<div class="e-con-inner">${inside(n.children)}</div>` : inside(n.children);
      return `<${n.tag} ${common}${opt('href', n.href)}>${body}</${n.tag}>`;
    }
    case 'widget':
      return `<div ${common} data-widget_type="${esc(n.type)}">${widgetContentHtml(n.content)}</div>`;
  }
}

/** The popup's element, as Elementor writes it into the page */
export const popupHtml = (p: ElementorPopup) =>
  `<div data-elementor-type="popup" data-elementor-id="${esc(p.popupId)}" class="elementor elementor-${esc(p.popupId)} elementor-location-popup" ` +
  `data-elementor-settings="${esc(p.settings)}" data-elementor-post-type="elementor_library">${p.children.map(nodeHtml).join('')}</div>`;
