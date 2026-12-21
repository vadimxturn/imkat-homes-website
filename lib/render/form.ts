// A form drawn from its data (types/form.ts) as Elementor's form widget draws it
import type { Form, FormField } from '@/types/form';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const opt = (name: string, value?: string) => (value === undefined ? '' : ` ${name}="${esc(value)}"`);
const req = (on: boolean) => (on ? ' required="required"' : '');

function field(f: FormField, size: string): string {
  const name = `form_fields[${f.key}]`;
  const id = `form-field-${f.key}`;
  if (f.type === 'honeypot') {
    return `<div class="elementor-field-type-text"><input size="1" type="text" name="${esc(name)}" id="${esc(id)}" class="elementor-field elementor-size-${size}" style="display:none !important;"></div>`;
  }
  const group = [
    `elementor-field-type-${f.type}`,
    'elementor-field-group',
    'elementor-column',
    `elementor-field-group-${f.key}`,
    `elementor-col-${f.width}`,
    ...(f.mobileWidth !== undefined ? [`elementor-sm-${f.mobileWidth}`] : []),
    ...(f.required ? ['elementor-field-required'] : []),
    ...(f.markRequired ? ['elementor-mark-required'] : []),
  ].join(' ');
  const label = 'label' in f && f.label !== undefined ? `<label for="${esc(id)}" class="elementor-field-label">${f.label}</label>` : '';
  const textual = `class="elementor-field elementor-size-${size} elementor-field-textual"`;
  let inside: string;
  switch (f.type) {
    case 'text':
    case 'email':
    case 'tel':
      inside = `${label}<input size="1" type="${f.type}" name="${esc(name)}" id="${esc(id)}" ${textual}${opt('placeholder', f.placeholder)}${req(f.required)}${
        f.pattern ? `${opt('pattern', f.pattern.regex)}${opt('title', f.pattern.message)}` : ''
      }>`;
      break;
    case 'hidden':
      inside = `<input size="1" type="hidden" name="${esc(name)}" id="${esc(id)}" ${textual}${opt('value', f.value)}>`;
      break;
    case 'textarea':
      inside = `${label}<textarea class="elementor-field-textual elementor-field elementor-size-${size}" name="${esc(name)}" id="${esc(id)}" rows="${f.rows}"${opt('placeholder', f.placeholder)}${req(f.required)}></textarea>`;
      break;
    case 'radio':
      inside =
        `${label}<div class="elementor-field-subgroup">` +
        f.options
          .map((o, i) => `<span class="elementor-field-option"><input type="radio" value="${esc(o.value)}" id="${esc(id)}-${i}" name="${esc(name)}"${req(f.required)}><label for="${esc(id)}-${i}">${o.label}</label></span>`)
          .join('') +
        '</div>';
      break;
    case 'select':
      inside =
        `${label}<div class="elementor-field elementor-select-wrapper remove-before"><div class="select-caret-down-wrapper"><i aria-hidden="true" class="eicon-caret-down"></i></div>` +
        `<select name="${esc(name)}" id="${esc(id)}" class="elementor-field-textual elementor-size-${size}"${req(f.required)}>` +
        f.options.map((o) => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join('') +
        '</select></div>';
      break;
    case 'acceptance':
      inside = `<div class="elementor-field-subgroup"><span class="elementor-field-option"><input type="checkbox" name="${esc(name)}" id="${esc(id)}" class="elementor-field elementor-size-${size} elementor-acceptance-field"${req(f.required)}><label for="${esc(id)}">${f.text}</label></span></div>`;
      break;
    case 'upload':
      inside = `${label}<input type="file" name="${esc(name)}" id="${esc(id)}" class="elementor-field elementor-size-${size} elementor-upload-field"${req(f.required)}>`;
      break;
    case 'step':
      inside = `<div class="e-field-step elementor-hidden" data-label="${esc(f.label)}" data-previousbutton="" data-nextbutton="" data-iconurl="${esc(f.iconUrl)}" data-iconlibrary="" data-icon=""></div>`;
      break;
    case 'html':
      inside = f.html;
      break;
    case 'recaptcha':
      inside = `<div class="elementor-field" id="${esc(id)}"></div>`;
      break;
  }
  return `<div class="${group}">${inside}</div>`;
}

/** The <form> element */
export function formHtml(form: Form): string {
  const s = form.submit;
  const button =
    `<div class="elementor-field-group elementor-column elementor-field-type-submit elementor-col-100 e-form__buttons">` +
    `<button class="elementor-button elementor-size-${s.size}${s.animation ? ` elementor-animation-${s.animation}` : ''}" type="submit"><span class="elementor-button-content-wrapper">` +
    `${s.icon !== undefined ? `<span class="elementor-button-icon">${s.icon}</span>` : ''}<span class="elementor-button-text">${esc(s.text)}</span></span></button></div>`;
  return (
    `<form class="elementor-form" method="post"${opt('id', form.domId)} name="${esc(form.name)}" aria-label="${esc(form.name)}">` +
    form.sends.map((h) => `<input type="hidden" name="${esc(h.name)}" value="${esc(h.value)}">`).join('') +
    `<div class="elementor-form-fields-wrapper elementor-labels-above">${form.fields.map((f) => field(f, form.fieldSize)).join('')}${button}</div></form>`
  );
}
