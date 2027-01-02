// Turns a checked form into what GoHighLevel receives (app/api/lead/route.js → LEAD_WEBHOOK_URL, a GHL "Inbound
// Webhook" workflow trigger). Flat keys, so every value can be mapped to a contact field in the workflow
// (docs/gohighlevel-leads.md lists them). The office comes from the page address here on the server, never from the
// browser, and decides the tags the workflow uses to route the lead.
import type { LeadBody } from './leadBody';

const OFFICES: Record<string, string> = {
  sacramento: 'Sacramento',
  'walnut-creek': 'Walnut Creek',
  'bay-area': 'Bay Area',
  'san-jose': 'San Jose',
  stockton: 'Stockton',
  reno: 'Reno',
  phoenix: 'Phoenix',
};
const STATE: Record<string, string> = { reno: 'NV', phoenix: 'AZ' };

/** The office site a page belongs to: its first folder, or "main" for the main site. */
export function officeOf(page: string): { id: string; name: string } {
  let path = '/';
  try {
    path = new URL(page, 'https://imkatconstruction.com').pathname;
  } catch {}
  const seg = path.split('/')[1] || '';
  return OFFICES[seg] ? { id: seg, name: OFFICES[seg] } : { id: 'main', name: 'Main site' };
}

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

/** A plain-words channel for the CRM, from one visit's UTMs, click IDs and referrer. */
export function channelOf(t: Record<string, string>, prefix: 'first_' | 'last_'): string {
  const get = (k: string) => (t[prefix + k] || '').toLowerCase();
  const source = get('utm_source'), medium = get('utm_medium'), ref = host(t[prefix + 'referrer'] || '');
  const paid = /cpc|ppc|paid|ads?$|display|cpm|retarget/.test(medium);
  if (get('gclid') || get('gbraid') || get('wbraid') || (paid && /google|youtube/.test(source))) return /youtube/.test(source) ? 'Paid video (YouTube)' : 'Paid search (Google Ads)';
  if (get('msclkid') || (paid && /bing|microsoft/.test(source))) return 'Paid search (Microsoft Ads)';
  if (get('fbclid') && !source) return 'Social (Facebook/Instagram)';
  if (/facebook|instagram|meta|^fb$|^ig$/.test(source)) return paid || /paid|ad/.test(medium) || get('utm_campaign') ? 'Paid social (Meta)' : 'Social (Facebook/Instagram)';
  if (get('ttclid') || /tiktok/.test(source)) return paid || get('ttclid') ? 'Paid social (TikTok)' : 'Social (TikTok)';
  if (/email|newsletter/.test(medium + source)) return 'Email';
  if (/sms|text/.test(medium)) return 'Text message';
  if (/tv|ctv|ott/.test(medium + source)) return 'TV';
  if (/chatgpt|openai/.test(source) || /chatgpt\.com|openai\.com|perplexity|gemini\.google|copilot\.microsoft|claude\.ai/.test(ref)) return 'AI assistant';
  if (source) return medium ? `Campaign (${source} / ${medium})` : `Campaign (${source})`;
  if (/google\.|bing\.|yahoo\.|duckduckgo\.|ecosia\.|yandex\./.test(ref)) return 'Organic search';
  if (/facebook|instagram|tiktok|youtube|linkedin|pinterest|nextdoor|reddit|x\.com|twitter|t\.co$/.test(ref)) return 'Social (organic)';
  if (/yelp|houzz|angi|thumbtack|homeadvisor|bbb\.org/.test(ref)) return 'Directory (' + ref + ')';
  if (ref) return 'Referral (' + ref + ')';
  return t[prefix + 'landing_page'] ? 'Direct' : '';
}

/** Which of the GHL workflows a form goes to (app/api/lead/route.js): the two booklets, events, the contact page, or
 * the main form. The booklets are told apart by their popup (5650 ADU models, 6880 interior design). */
export type FormKind = 'models_booklet' | 'interior_booklet' | 'event' | 'contact' | 'main';
export function formKind(name: string, fields: LeadBody): FormKind {
  const popup = typeof fields.popup === 'string' ? fields.popup : '';
  if (popup === '5650') return 'models_booklet';
  if (popup === '6880' || /design brochure/i.test(name)) return 'interior_booklet';
  if (/reserve your spot|event/i.test(name) || fields.event_id !== undefined || fields.posttitle !== undefined) return 'event';
  if (/contact/i.test(name)) return 'contact';
  return 'main';
}
const BOOKLET: Partial<Record<FormKind, string>> = { models_booklet: 'ADU Models Booklet', interior_booklet: 'Interior Design Booklet' };

/** The form as Elementor's webhook sent it ("advanced data"), so the workflows copied from the live site map unchanged. */
function elementorFields(fields: LeadBody, page: string) {
  const out: Record<string, { id: string; type: string; title: string; value: string; raw_value: string; required: string }> = {};
  for (const [k, v] of Object.entries(fields)) {
    if (k === 'form' || k === 'page' || typeof v !== 'string') continue;
    out[k] = { id: k, type: /mail/i.test(k) ? 'email' : /phone/i.test(k) ? 'tel' : 'text', title: k.replace(/_/g, ' '), value: v, raw_value: v, required: '0' };
  }
  if (!out.page_url && page) out.page_url = { id: 'page_url', type: 'hidden', title: 'page url', value: page, raw_value: page, required: '0' };
  return out;
}

/** What the webhook receives. `lead` is the checked form (no trap field); `extra` the server's own details. */
export function leadPayload(lead: LeadBody, extra: Record<string, string>) {
  const { tracking, ...fields } = lead;
  let t: Record<string, string> = {};
  try {
    const parsed: unknown = JSON.parse(text(tracking) || '{}');
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      for (const [k, v] of Object.entries(parsed)) if (typeof v === 'string' && /^[a-z_]{2,40}$/.test(k)) t[k] = v.slice(0, 500);
    }
  } catch {
    t = {};
  }
  const page = text(fields.page) || t.page_url || '';
  const office = officeOf(page);
  // UTMs the form itself carried (two WordPress forms have hidden utm fields) count as this visit's
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']) {
    const v = text(fields[k]);
    if (v && !t['last_' + k]) t['last_' + k] = v;
  }
  const firstChannel = channelOf(t, 'first_');
  const lastChannel = channelOf(t, 'last_') || firstChannel;

  // name fields of the site: name / nameggs / 1name (+ last / lastname), or first_name / last_name
  const pick = (re: RegExp) => text(Object.entries(fields).find(([k, v]) => re.test(k) && text(v))?.[1]);
  const full = pick(/^(name|nameggs|1name|2name|full_name|your_name)$/i);
  const first = pick(/^(first_name|firstname|fname|first)$/i) || full.split(/\s+/)[0] || '';
  const last = pick(/^(last_name|lastname|last|lname)$/i) || full.split(/\s+/).slice(1).join(' ');
  const email = Object.entries(fields).find(([k, v]) => /mail/i.test(k) && /@/.test(text(v)));
  const phone = Object.entries(fields).find(([k, v]) => /phone|^field_d2cf403$/i.test(k) && text(v).replace(/\D/g, '').length >= 7);

  const kind = formKind(text(fields.form), fields);
  const form = BOOKLET[kind] || text(fields.form) || 'Website form';
  // the visitor's other answers as "Label: value" lines, for the contact's notes
  const SKIP = /^(form|page|popup|name|first|last|first_name|last_name|zip_code|zip|tracking|utm_\w+|gclid|fbclid|resume|event_id|posttitle)$|mail|phone|^field_d2cf403$/i;
  const answers = Object.entries(fields)
    .filter(([k, v]) => !SKIP.test(k) && typeof v === 'string' && v.trim())
    .map(([k, v]) => `${k.replace(/_/g, ' ')}: ${text(v)}`)
    .join('\n');
  const tags = ['Website Lead', `Office: ${office.name}`, `Form: ${form}`, lastChannel && `Channel: ${lastChannel.replace(/ \(.*$/, '')}`].filter(Boolean);

  return {
    // contact
    first_name: first,
    last_name: last,
    full_name: [first, last].filter(Boolean).join(' '),
    email: email ? text(email[1]) : '',
    phone: phone ? text(phone[1]) : '',
    zip_code: text(fields.zip_code) || text(fields.zip),
    // routing: the GHL workflow branches on "office"
    office: office.id,
    office_name: office.name,
    office_state: STATE[office.id] || 'CA',
    website: office.id === 'main' ? 'imkatconstruction.com' : `imkatconstruction.com/${office.id}`,
    tags: tags.join(', '),
    tag_list: tags,
    form_name: form,
    answers,
    message: text(fields.message),
    event: text(fields.posttitle),
    // the page
    page_url: page,
    page_path: t.page_path || (page ? new URL(page, 'https://imkatconstruction.com').pathname : ''),
    page_title: t.page_title || '',
    previous_page: t.previous_page || '',
    pages_this_visit: t.pages_this_visit || '',
    // latest visit with a campaign, ad click or outside referrer (the one that brought the lead)
    lead_source: lastChannel,
    utm_source: t.last_utm_source || '',
    utm_medium: t.last_utm_medium || '',
    utm_campaign: t.last_utm_campaign || '',
    utm_term: t.last_utm_term || '',
    utm_content: t.last_utm_content || '',
    utm_id: t.last_utm_id || '',
    gclid: t.last_gclid || t.first_gclid || '',
    gbraid: t.last_gbraid || '',
    wbraid: t.last_wbraid || '',
    fbclid: t.last_fbclid || '',
    msclkid: t.last_msclkid || '',
    ttclid: t.last_ttclid || '',
    referrer: t.last_referrer || '',
    landing_page: t.last_landing_page || '',
    last_touch_date: t.last_date || '',
    // very first visit
    first_source: firstChannel,
    first_utm_source: t.first_utm_source || '',
    first_utm_medium: t.first_utm_medium || '',
    first_utm_campaign: t.first_utm_campaign || '',
    first_referrer: t.first_referrer || '',
    first_landing_page: t.first_landing_page || '',
    first_touch_date: t.first_date || '',
    // ad platform IDs (for sending conversions back later)
    fbc: t.fbc || '',
    fbp: t.fbp || '',
    ga_client_id: t.ga_client_id || '',
    callrail_session: t.callrail_session || '',
    // everything the form held, under its own names
    form_fields: fields,
    // the same in Elementor's webhook format (the workflows copied from the WordPress ones read these)
    fields: elementorFields(fields, page),
    form: { id: form, name: form },
    meta: { page_url: { title: 'Page URL', value: page }, user_agent: { title: 'User Agent', value: extra.user_agent || '' }, remote_ip: { title: 'Remote IP', value: extra.ip || '' } },
    form_kind: kind,
    booklet: BOOKLET[kind] || '',
    // field labels, as the live "UTM Lead Tracking - Brochure Form" workflow reads them ({{inboundWebhookRequest.[Email Address]}} …)
    'First Name': first,
    'Last Name': last,
    'Email Address': email ? text(email[1]) : '',
    'Phone Number': phone ? text(phone[1]) : '',
    'UTM Source': t.last_utm_source || '',
    'UTM Medium': t.last_utm_medium || '',
    'UTM Campaign': t.last_utm_campaign || '',
    'UTM Term': t.last_utm_term || '',
    'UTM Content': t.last_utm_content || '',
    ...extra,
  };
}
