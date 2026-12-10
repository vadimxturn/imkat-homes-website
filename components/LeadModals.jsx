'use client';
import { useEffect, useState } from 'react';

const STEPS = [
  {
    name: 'addition_type', label: 'Addition Type',
    q: 'What type of addition would you like to add?',
    sub: 'Pick the option that best matches your property goals.',
    options: ['Detached ADU', 'Attached ADU', 'Garage Conversion'],
  },
  {
    name: 'square_feet', label: 'Size Estimate',
    q: 'What’s the estimated square footage of this addition?',
    sub: 'Choose the option that’s closest to your plan — this helps us estimate your cost and timeline accurately.',
    options: ['Less than 300 sq ft', '300–500 sq ft', '500–1,000 sq ft', '1,000–1,200 sq ft', 'More than 1200 sq ft', 'I don’t know yet'],
  },
  {
    name: 'budget', label: 'Budget',
    q: 'What’s your desired budget for your ADU project?',
    sub: 'Your budget helps us match the right design options, materials, and construction approach for your ADU.',
    options: ['$150K and Under', '$150K–$199K', '$200K–$249K', '$250K–$300K', '$350K+'],
  },
  { name: 'details', label: 'Details', q: 'Tell us a little about your project (optional)', sub: 'Share any extra details that can help us understand your goals — like purpose, layout ideas, or who the space is for.' },
  { name: 'name', label: 'User Info', q: 'What’s your name?', sub: 'We’ll use this to personalize your estimate and follow up with your project details.' },
  { name: 'contact', label: 'Contact', q: 'Where should we send your quote?', sub: 'We’ll use this to personalize your estimate and follow up with your project details.' },
];

async function submitLead(payload) {
  const res = await fetch('/api/lead/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, page: window.location.href }),
  });
  if (!res.ok) throw new Error('Request failed');
}

function EstimateForm({ onDone }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const s = STEPS[step];
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const canContinue = () => {
    if (s.options) return !!data[s.name];
    if (s.name === 'name') return data.first_name && data.last_name;
    if (s.name === 'contact') return /\S+@\S+\.\S+/.test(data.email || '') && (data.phone || '').replace(/\D/g, '').length >= 10;
    return true;
  };

  const next = async () => {
    if (!canContinue()) { setError('Please complete this step to continue.'); return; }
    setError('');
    if (step < STEPS.length - 1) { setStep(step + 1); return; }
    setSending(true);
    try { await submitLead({ form: 'estimate', ...data }); onDone(); }
    catch { setError('Something went wrong. Please call (916) 347-5679.'); }
    finally { setSending(false); }
  };

  return (
    <div className="estimate">
      <ol className="steps">
        {STEPS.map((x, i) => (
          <li key={x.name} className={i < step ? 'done' : i === step ? 'current' : ''}>
            <span>{i < step ? '✓' : i + 1}</span>{x.label}
          </li>
        ))}
      </ol>
      <h3>{s.q}</h3>
      <p className="muted">{s.sub}</p>

      {s.options && (
        <div className="choice-grid">
          {s.options.map((o) => (
            <button type="button" key={o} className={'choice' + (data[s.name] === o ? ' active' : '')} onClick={() => set(s.name, o)}>{o}</button>
          ))}
        </div>
      )}
      {s.name === 'details' && (
        <label className="field">Project Details
          <textarea rows={4} placeholder="e.g Building a rental ADU for extra income." value={data.details || ''} onChange={(e) => set('details', e.target.value)} />
        </label>
      )}
      {s.name === 'name' && (
        <div className="field-row">
          <label className="field">First Name*<input placeholder="e.g John" value={data.first_name || ''} onChange={(e) => set('first_name', e.target.value)} /></label>
          <label className="field">Last Name*<input placeholder="e.g Mark" value={data.last_name || ''} onChange={(e) => set('last_name', e.target.value)} /></label>
        </div>
      )}
      {s.name === 'contact' && (
        <div className="field-row">
          <label className="field">Email*<input type="email" placeholder="e.g example@email.com" value={data.email || ''} onChange={(e) => set('email', e.target.value)} /></label>
          <label className="field">Phone Number*<input type="tel" placeholder="e.g., (916) 702-7802" value={data.phone || ''} onChange={(e) => set('phone', e.target.value)} /></label>
        </div>
      )}

      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        {step > 0 && <button type="button" className="btn btn-outline" onClick={() => setStep(step - 1)}>Back</button>}
        <button type="button" className="btn btn-gold" disabled={sending} onClick={next}>
          {step === STEPS.length - 1 ? (sending ? 'Sending…' : 'Get My Quote') : 'Continue'}
        </button>
      </div>
    </div>
  );
}

export function SimpleLeadForm({ form, button = 'Submit', fields = ['name', 'email', 'phone'], onDone }) {
  const [data, setData] = useState({});
  const [status, setStatus] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try { await submitLead({ form, ...data }); setStatus('sent'); onDone?.(); }
    catch { setStatus('error'); }
  };
  if (status === 'sent') return <p className="form-success">Thank you! Our team will be in touch shortly.</p>;
  const labels = { name: 'Full Name', email: 'Email', phone: 'Phone', message: 'Message', address: 'Property Address', referrer: 'Your Name', referral: 'Referral Name' };
  return (
    <form className="lead-form" onSubmit={submit}>
      {fields.map((f) =>
        f === 'message' ? (
          <label key={f} className="field">{labels[f]}<textarea rows={4} onChange={(e) => setData({ ...data, [f]: e.target.value })} /></label>
        ) : (
          <label key={f} className="field">{labels[f] || f}
            <input required={f !== 'address'} type={f === 'email' ? 'email' : f === 'phone' ? 'tel' : 'text'} onChange={(e) => setData({ ...data, [f]: e.target.value })} />
          </label>
        )
      )}
      {status === 'error' && <p className="form-error">Something went wrong. Please call (916) 347-5679.</p>}
      <button className="btn btn-gold" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : button}</button>
    </form>
  );
}

export default function LeadModals() {
  const [kind, setKind] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onOpen = (e) => { setDone(false); setKind(e.detail); };
    window.addEventListener('imkat:modal', onOpen);
    return () => window.removeEventListener('imkat:modal', onOpen);
  }, []);
  useEffect(() => {
    document.body.style.overflow = kind ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setKind(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [kind]);

  if (!kind) return null;
  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && setKind(null)}>
      <div className="modal-box">
        <button type="button" className="close" aria-label="Close" onClick={() => setKind(null)}>×</button>
        {done ? (
          <div className="modal-done">
            <h3>Thank you!</h3>
            <p>We received your request. An IMKAT ADU specialist will reach out shortly.</p>
          </div>
        ) : kind === 'estimate' ? (
          <EstimateForm onDone={() => setDone(true)} />
        ) : (
          <div>
            <h3>Download Our Brochure</h3>
            <p className="muted">Explore materials, color palettes, and design styles.</p>
            <SimpleLeadForm form="brochure" button="Download Now" onDone={() => setDone(true)} />
          </div>
        )}
      </div>
    </div>
  );
}
