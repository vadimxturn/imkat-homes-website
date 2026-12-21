// Elementor layouts and forms as data (types/elementor.ts, types/form.ts), read from captured markup. Forms are read
// field by field from Elementor's own settings; headings, text and buttons are typed when their markup is the usual
// one, and other widgets keep their HTML.
import { attr, decode, elementAt, inner, plain } from '@/lib/html/elements';
import { isSameMarkup, sameMarkup } from '@/lib/html/sameMarkup';
import { popupHtml, widgetContentHtml } from '@/lib/render/elementor';
import type { ElementorNode, ElementorPopup, WidgetContent } from '@/types/elementor';
import type { Form, FormField } from '@/types/form';

export function children(element: string): string[] {
  const out: string[] = [];
  let rest = inner(element);
  for (;;) {
    const at = rest.search(/<[a-z]/i);
    if (at < 0) return out;
    const child = elementAt(rest, at);
    if (!child) return out;
    out.push(child);
    rest = rest.slice(at + child.length);
  }
}

const classesOf = (el: string) => (attr(el, 'class') ?? '').split(/\s+/).filter((c) => c && c !== 'e-lazyloaded');
const SVG = /<svg\b[\s\S]*?<\/svg>/;
const sizeOf = (el: string) => el.match(/\belementor-size-(\w+)/)?.[1] ?? '';

// --- forms ---

function fieldOf(group: string, where: string): FormField | 'submit' {
  const cls = classesOf(group);
  if (cls.includes('elementor-field-type-submit')) return 'submit';
  const input = group.match(/<(?:input|textarea|select)\b[^>]*>/)?.[0] ?? '';
  const name = attr(input, 'name')?.match(/^form_fields\[(.+)\]$/)?.[1];
  if (cls.length === 1 && cls[0] === 'elementor-field-type-text') return { type: 'honeypot', key: name ?? '' };
  const type = cls.find((c) => c.startsWith('elementor-field-type-'))?.slice('elementor-field-type-'.length);
  const key = cls.find((c) => c.startsWith('elementor-field-group-'))?.slice('elementor-field-group-'.length);
  if (!type || !key) throw new Error(`${where}: a form field without a type or key`);
  const num = (prefix: string) => {
    const c = cls.find((x) => x.startsWith(prefix));
    return c === undefined ? undefined : Number(c.slice(prefix.length));
  };
  const base = {
    key,
    width: num('elementor-col-') ?? 100,
    ...(num('elementor-sm-') !== undefined && { mobileWidth: num('elementor-sm-')! }),
    required: cls.includes('elementor-field-required'),
    markRequired: cls.includes('elementor-mark-required'),
  };
  const labelHtml = group.match(/<label\b[^>]*class="elementor-field-label"[^>]*>([\s\S]*?)<\/label>/)?.[1];
  const label = labelHtml !== undefined ? { label: labelHtml } : {};
  const a = (n: string) => {
    const v = attr(input, n);
    return v === undefined ? undefined : decode(v);
  };
  switch (type) {
    case 'text':
    case 'email':
    case 'tel': {
      const [placeholder, regex, message] = [a('placeholder'), a('pattern'), a('title')];
      return {
        ...base,
        type,
        ...label,
        ...(placeholder !== undefined && { placeholder }),
        ...(regex !== undefined && { pattern: { regex, message: message ?? '' } }),
      };
    }
    case 'hidden': {
      const value = a('value');
      return { ...base, type, ...(value !== undefined && { value }) };
    }
    case 'textarea': {
      const placeholder = a('placeholder');
      return { ...base, type, ...label, rows: Number(a('rows') ?? 4), ...(placeholder !== undefined && { placeholder }) };
    }
    case 'radio':
      return {
        ...base,
        type,
        ...label,
        options: [...group.matchAll(/<span class="elementor-field-option">\s*(<input\b[^>]*>)\s*<label\b[^>]*>([\s\S]*?)<\/label>/g)].map(([, inp, text]) => ({
          label: text!,
          value: decode(attr(inp!, 'value') ?? ''),
        })),
      };
    case 'select':
      return {
        ...base,
        type,
        ...label,
        options: [...group.matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/g)].map(([, at, text]) => ({ label: plain(text!), value: decode(attr(`<option${at}>`, 'value') ?? '') })),
      };
    case 'acceptance':
      return { ...base, type, text: group.match(/<label for="[^"]*">([\s\S]*?)<\/label>/)?.[1] ?? '' };
    case 'upload':
      return { ...base, type, ...label };
    case 'step': {
      const step = group.match(/<div class="e-field-step[^>]*>/)?.[0] ?? '';
      return { ...base, type, label: decode(attr(step, 'data-label') ?? ''), iconUrl: decode(attr(step, 'data-iconurl') ?? '') };
    }
    case 'html':
      return { ...base, type, html: inner(group) };
    case 'recaptcha':
      return { ...base, type };
    default:
      throw new Error(`${where}: a form field of an unknown type (${type})`);
  }
}

export function readForm(formEl: string, where: string): Form {
  const wrapper = children(formEl).find((c) => classesOf(c).includes('elementor-form-fields-wrapper')) ?? '';
  const sends = children(formEl)
    .filter((c) => c.startsWith('<input'))
    .map((i) => ({ name: decode(attr(i, 'name') ?? ''), value: decode(attr(i, 'value') ?? '') }));
  let submit: Form['submit'] | undefined;
  const fields: FormField[] = [];
  for (const group of children(wrapper)) {
    const f = fieldOf(group, where);
    if (f !== 'submit') {
      fields.push(f);
      continue;
    }
    const button = group.match(/<button\b[^>]*>/)?.[0] ?? '';
    const icon = group.match(/<span class="elementor-button-icon">\s*(<svg\b[\s\S]*?<\/svg>)/)?.[1];
    const animation = attr(button, 'class')?.match(/\belementor-animation-([\w-]+)/)?.[1];
    submit = {
      text: plain(group.match(/<span class="elementor-button-text">([\s\S]*?)<\/span>/)?.[1] ?? ''),
      size: sizeOf(button),
      ...(animation !== undefined && { animation }),
      ...(icon !== undefined && { icon }),
    };
  }
  if (!submit) throw new Error(`${where}: a form without its send button`);
  const domId = attr(formEl, 'id');
  return {
    ...(domId !== undefined && { domId: decode(domId) }),
    name: decode(attr(formEl, 'name') ?? ''),
    sends,
    fieldSize: sizeOf(wrapper.match(/<(?:input|textarea|select)\b[^>]*elementor-size-\w+[^>]*>/)?.[0] ?? ''),
    fields,
    submit,
  };
}

// --- layouts ---

function contentOf(widget: string, cls: string[], where: string): WidgetContent {
  const html = inner(widget);
  const typed = (c: WidgetContent): WidgetContent => (isSameMarkup(widgetContentHtml(c), html) ? c : { kind: 'html', html });
  if (cls.includes('elementor-widget-form')) {
    const [formEl] = children(widget);
    if (!formEl?.startsWith('<form')) throw new Error(`${where}: a form widget without a form`);
    return { kind: 'form', form: readForm(formEl, `${where} form ${attr(widget, 'data-id')}`) };
  }
  if (cls.includes('elementor-widget-heading')) {
    const [h] = children(widget);
    const tag = h?.match(/^<(h[1-6]|p|div|span)\b/)?.[1];
    if (h && tag) return typed({ kind: 'heading', tag, classes: classesOf(h), html: inner(h) });
  }
  if (cls.includes('elementor-widget-text-editor')) return typed({ kind: 'text', html: html.trim() });
  if (cls.includes('elementor-widget-button')) {
    const a = widget.match(/<a\b[^>]*>/)?.[0] ?? '';
    const icon = widget.match(/<span class="elementor-button-icon">\s*(<svg\b[\s\S]*?<\/svg>)/)?.[1];
    return typed({
      kind: 'button',
      href: decode(attr(a, 'href') ?? ''),
      text: plain(widget.match(/<span class="elementor-button-text">([\s\S]*?)<\/span>/)?.[1] ?? ''),
      size: sizeOf(a),
      ...(icon !== undefined && { icon }),
    });
  }
  return { kind: 'html', html };
}

export function readNode(el: string, where: string): ElementorNode {
  const cls = classesOf(el);
  const settings = attr(el, 'data-settings');
  const base = { id: attr(el, 'data-id') ?? '', classes: cls, ...(settings !== undefined && { settings: decode(settings) }) };
  const kids = (parent: string) => children(parent).map((c) => readNode(c, where));
  if (cls.includes('elementor-section')) {
    const [box] = children(el);
    return { ...base, kind: 'section', gap: classesOf(box ?? '').filter((c) => c !== 'elementor-container').join(' '), children: kids(box ?? '') };
  }
  if (cls.includes('elementor-column')) {
    const [wrap] = children(el);
    return { ...base, kind: 'column', children: kids(wrap ?? '') };
  }
  if (cls.includes('e-con')) {
    const [first] = children(el);
    const boxed = !!first && classesOf(first).includes('e-con-inner');
    const href = attr(el, 'href');
    return {
      ...base,
      kind: 'container',
      tag: el.startsWith('<a') ? 'a' : 'div',
      ...(href !== undefined && { href: decode(href) }),
      boxed,
      children: kids(boxed ? first! : el),
    };
  }
  if (cls.includes('elementor-widget')) {
    return { ...base, kind: 'widget', type: decode(attr(el, 'data-widget_type') ?? ''), content: contentOf(el, cls, where) };
  }
  throw new Error(`${where}: an element that is not a section, column, container or widget (${el.slice(0, 80)})`);
}

// What the layouts leave out: the class a script adds on scroll and WP Rocket's lazy-render mark
const withoutScriptMarks = (html: string) =>
  html.replace(/ data-wpr-lazyrender="[^"]*"/g, '').replace(/ class="([^"]*)"/g, (_, c: string) => ` class="${c.split(/\s+/).filter((x) => x && x !== 'e-lazyloaded').join(' ')}"`);

/** The Elementor popup in this captured popup element */
export function readPopup(raw: string, where: string): ElementorPopup {
  const root = raw.trim();
  const popup: ElementorPopup = {
    popupId: attr(root, 'data-elementor-id') ?? '',
    settings: decode(attr(root, 'data-elementor-settings') ?? ''),
    children: children(root).map((c) => readNode(c, where)),
  };
  sameMarkup(popupHtml(popup), withoutScriptMarks(root), where);
  return popup;
}
