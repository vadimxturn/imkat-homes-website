import { getPayloadClient, getSiteId, siteOf } from '@/cms/lib/cms';
import { readLead } from '@/lib/leadBody';

// Receives every form on both sites: saves it in the CMS (Form submissions, per office) and
// forwards it to that office's webhook (Office sites -> leadWebhookUrl), falling back to LEAD_WEBHOOK_URL.
export async function POST(req) {
  const { body, error, status } = await readLead(req);
  if (error) return Response.json({ ok: false, error }, { status });

  let pagePath = '/';
  try { pagePath = new URL(body.page || '/', 'https://x').pathname; } catch {}
  const site = siteOf(pagePath);
  const lead = {
    ...body,
    office: site,
    source: 'imkat-nextjs',
    submitted_at: new Date().toISOString(),
    ip: req.headers.get('x-forwarded-for') || '',
    user_agent: req.headers.get('user-agent') || '',
  };

  const payload = await getPayloadClient();
  let webhook = process.env.LEAD_WEBHOOK_URL || '';
  let saved = null;
  if (payload) {
    try {
      const siteId = await getSiteId(site);
      const siteDoc = siteId ? await payload.findByID({ collection: 'sites', id: siteId, depth: 0 }) : null;
      if (siteDoc?.leadWebhookUrl) webhook = siteDoc.leadWebhookUrl;
      const pick = (re) => Object.entries(body).find(([k, v]) => re.test(k) && v)?.[1] || '';
      saved = await payload.create({
        collection: 'leads',
        data: {
          tenant: siteId || undefined,
          name: pick(/name/i),
          email: pick(/mail/i),
          phone: pick(/phone|tel/i),
          formName: body.form || '',
          page: pagePath,
          data: lead,
        },
      });
    } catch (e) {
      console.error('Could not save lead in CMS', e?.message);
    }
  }

  if (!webhook) {
    // Saved in the CMS is fine; never tell a visitor "successful" when nobody will receive the lead.
    if (saved) return Response.json({ ok: true, forwarded: false });
    console.error('No webhook set and lead not saved; lead not delivered', lead);
    return Response.json({ ok: false, error: 'Lead not delivered' }, { status: 503 });
  }
  const res = await fetch(webhook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
  if (saved && res.ok) {
    try { await payload.update({ collection: 'leads', id: saved.id, data: { forwarded: true } }); } catch {}
  }
  if (!res.ok) {
    console.error('Webhook failed', res.status);
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true, forwarded: true });
}
