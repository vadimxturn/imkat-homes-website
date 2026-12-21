// A form as Elementor stores it: the widget's fields with their settings (type, key, label, width, required ...),
// drawn by lib/render/form.ts the way Elementor's form widget draws them, so public/wp/js/app.js (steps, quiz cards,
// sending to /api/lead) works on it unchanged.

interface FieldBase {
  /** Elementor's custom id: the field is sent as form_fields[key] */
  key: string;
  /** Column width in percent (elementor-col-N), and on phones when it differs (elementor-sm-N) */
  width: number;
  mobileWidth?: number;
  required: boolean;
  /** The required mark shown after the label */
  markRequired: boolean;
}

/** The label as written in the editor: text, sometimes with an instruction paragraph after it */
type LabelHtml = string;

export type FormField =
  | (FieldBase & {
      type: 'text' | 'email' | 'tel';
      label?: LabelHtml;
      placeholder?: string;
      /** Allowed characters, with the message shown when the value does not match (phone fields) */
      pattern?: { regex: string; message: string };
    })
  | (FieldBase & { type: 'textarea'; label?: LabelHtml; rows: number; placeholder?: string })
  /** Options: the text shown (as written) and the value sent */
  | (FieldBase & { type: 'radio'; label?: LabelHtml; options: { label: LabelHtml; value: string }[] })
  /** A drop-down list: the text shown and the value sent */
  | (FieldBase & { type: 'select'; label?: LabelHtml; options: { label: string; value: string }[] })
  /** A box to tick, with its text as written */
  | (FieldBase & { type: 'acceptance'; text: LabelHtml })
  | (FieldBase & { type: 'upload'; label?: LabelHtml })
  /** Filled by the page script (tracking parameters) or with a fixed value */
  | (FieldBase & { type: 'hidden'; value?: string })
  /** The start of a step of a multi-step form */
  | (FieldBase & { type: 'step'; label: string; iconUrl: string })
  /** HTML written in the editor (the quiz's picture cards) */
  | (FieldBase & { type: 'html'; html: string })
  | (FieldBase & { type: 'recaptcha' })
  /** The field left empty by people and filled by spam robots */
  | { type: 'honeypot'; key: string };

export interface Form {
  /** The form element's id and name */
  domId?: string;
  name: string;
  /** What WordPress sent with every form: the page's id and title, the widget's id */
  sends: { name: string; value: string }[];
  /** Size of the fields (elementor-size-sm, -md ...) */
  fieldSize: string;
  fields: FormField[];
  submit: { text: string; size: string; animation?: string; icon?: string };
}
