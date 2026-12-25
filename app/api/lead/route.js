import { readLead } from '@/lib/leadBody';
import { checkLead, checkRepeats } from '@/lib/leadChecks';

// Receives every form on the site and forwards it to GoHighLevel (or any webhook).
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

  const lead = {
    ...checked.lead,
    source: 'imkat-nextjs',
    submitted_at: new Date().toISOString(),
    ip: req.headers.get('x-forwarded-for') || '',
    user_agent: req.headers.get('user-agent') || '',
  };

  const url = process.env.LEAD_WEBHOOK_URL;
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
