// "Reserve your spot" in the client's design. public/wp/js/app.js sends it like every Elementor form, so the names and
// hidden fields are Elementor's.
import type { ClientEventPage } from '@/types/event';

const FIELDS = [
  { name: 'name', label: 'First name', required: true, type: 'text', autoComplete: 'given-name', placeholder: 'John' },
  { name: 'last', label: 'Last name', type: 'text', autoComplete: 'family-name', placeholder: 'Doe' },
  { name: 'email', label: 'Email', required: true, type: 'email', autoComplete: 'email', placeholder: 'you@email.com', full: true },
  { name: 'phone', label: 'Phone', required: true, type: 'tel', autoComplete: 'tel', placeholder: '(916) 555-7890', full: true },
];
const Sent = ({ name, value }: { name: string; value?: string }) => (
  <input className="elementor-field elementor-size-sm elementor-field-textual" id={`form-field-${name}`} name={`form_fields[${name}]`} size={1} type="hidden" value={value} />
);

export default function EventForm({ e }: { e: ClientEventPage }) {
  const sends = { post_id: '1175', form_id: 'afaa331', referer_title: e.sends.pageTitle, queried_id: e.formId };
  return (
    <form aria-label="Reserve Your Spot" className="elementor-form imk-ev__form" method="post" name="Reserve Your Spot">
      {Object.entries(sends).map(([name, value]) => (
        <input key={name} name={name} type="hidden" value={value} />
      ))}
      <Sent name="posttitle" value={e.sends.title} />
      <Sent name="event_id" value={e.formId} />
      <Sent name="turnx_vid" />
      <div className="imk-ev__fields">
        {FIELDS.map(({ name, label, full, ...input }) => (
          <div className={`imk-ev__field${full ? ' imk-ev__field--full' : ''}`} key={name}>
            <label htmlFor={`imk-ev-${name}`}>
              {label}
              {input.required && (
                <>
                  {' '}
                  <i>*</i>
                </>
              )}
            </label>
            <input {...input} id={`imk-ev-${name}`} name={`form_fields[${name}]`} />
          </div>
        ))}
      </div>
      <button className="imk-ev__submit" type="submit">
        Reserve my spot
      </button>
      <p className="imk-ev__fine">Free · No obligation · We’ll confirm your spot</p>
    </form>
  );
}
