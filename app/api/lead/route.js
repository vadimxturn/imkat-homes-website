import { readLead } from '@/lib/leadBody';
import { checkLead, checkRepeats } from '@/lib/leadChecks';
import { leadPayload } from '@/lib/leadPayload';

// Receives every form on the site and forwards it to GoHighLevel (or any webhook), with the office site, UTMs and
// referrer of the visitor (docs/gohighlevel-leads.md).
// Set LEAD_WEBHOOK_URL in Vercel → Project → Settings → Environment Variables.
export async function POST(req) {
  const { body, error, status } = await readLead(req);
  if (error) return Response.json({ ok: false, error }, { status });

  const checked = checkLead(body);
  const refusal = checked.refusal || checkRepeats(req.headers.get('x-forwarded-for'));
  if (refusal) {
    // The reason only: the log holds nothing about the visitor.
    console.warn('Lead refused:', refusal.reason);
    const headers = refusal.retryAfter ? { 'Retry-After': String(refusal.retryAfter) } : {};
    return Response.json({ ok: false, error: 'Lead not accepted' }, { status: refusal.status, headers });
  }

  // GoHighLevel-ready: contact, office (from the page address), tags, UTMs, referrer (lib/leadPayload.ts)
  const lead = leadPayload(checked.lead, {
    source: 'imkat-nextjs',
    submitted_at: new Date().toISOString(),
    ip: req.headers.get('x-forwarded-for') || '',
    user_agent: req.headers.get('user-agent') || '',
  });

  // ?dry=1 shows what GoHighLevel would receive, without sending it (for checking the setup)
  if (new URL(req.url).searchParams.get('dry') === '1') return Response.json({ ok: true, dry: true, lead });

  // GoHighLevel folder "New Website Webhooks (Next.js site)": one workflow per form kind. LEAD_WEBHOOK_URL_EVENT (event
  // sign-ups), LEAD_WEBHOOK_URL_CONTACT (contact page), LEAD_WEBHOOK_URL_MODELS_BOOKLET (ADU models brochure),
  // LEAD_WEBHOOK_URL_INTERIOR_BOOKLET (interior design brochure), LEAD_WEBHOOK_URL (main form and everything else). An office in its
  // own GHL sub-account can have its own: LEAD_WEBHOOK_URL_PHOENIX, _RENO, _WALNUT_CREEK… (wins over the others)
  const env = process.env;
  const url = env[`LEAD_WEBHOOK_URL_${lead.office.toUpperCase().replace(/-/g, '_')}`] || env[`LEAD_WEBHOOK_URL_${lead.form_kind.toUpperCase()}`] || env.LEAD_WEBHOOK_URL;
  if (!url) {
    // Never tell a visitor "successful" when nobody will receive the lead.
    console.error('LEAD_WEBHOOK_URL not set; lead not delivered');
    return Response.json({ ok: false, error: 'Lead not delivered' }, { status: 503 });
  }

  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    });
  } catch {
    console.error('Webhook could not be reached; lead not delivered');
    return Response.json({ ok: false }, { status: 502 });
  }

  if (!res.ok) {
    console.error('Webhook failed', res.status);
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true, forwarded: true });
}
