// Convert content/settings/sites.json <-> SiteSettings global fields, preserving key order byte-for-byte.
export const SITES_FILE = 'content/settings/sites.json';

type Obj = Record<string, any>;

const SITE_LABELS = { main: 'Main Site (CA)', reno: 'Reno Site (NV)' } as const;
const PHONE_E164 = /^\+1\d{10}$/;
const PHONE_DISPLAY = /^(?:\+1[\s.-]*)?(?:\(\d{3}\)|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}$/;
const PHONE_SCHEMA = /^\+1[\s.-]?\d{3}[\s.-]?\d{3}[\s.-]?\d{4}$/;

const pick = (v: unknown, fallback: string): string => (v === undefined ? fallback : v === null ? '' : String(v));

function isHttpsOrigin(v: string): boolean {
  if (!/^https:\/\/[^\s"<>]+$/.test(v)) return false;
  try {
    const u = new URL(v);
    return u.protocol === 'https:' && Boolean(u.hostname);
  } catch {
    return false;
  }
}

function phoneProblem(siteLabel: string, phone: Obj): string | null {
  const display = String(phone?.display ?? '');
  const e164 = String(phone?.e164 ?? '');
  const schema = String(phone?.schema ?? '');

  if (!PHONE_DISPLAY.test(display)) {
    return `${siteLabel}: Phone shown (phoneDisplay) must be a +1 / 10-digit US number such as (916) 702-7802.`;
  }
  if (!PHONE_E164.test(e164)) {
    return `${siteLabel}: Phone link (phoneE164) must be +1 and ten digits, such as +19167027802.`;
  }
  if (!PHONE_SCHEMA.test(schema)) {
    return `${siteLabel}: Phone structured data (phoneSchema) must be +1 and ten digits, such as +1-916-702-7802.`;
  }

  const displayDigits = display.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  const e164Digits = e164.slice(2);
  const schemaDigits = schema.slice(2).replace(/\D/g, '');
  if (displayDigits !== e164Digits || schemaDigits !== e164Digits) {
    return `${siteLabel}: Phone shown (phoneDisplay), phone link (phoneE164), and phone structured data (phoneSchema) must be the same number.`;
  }
  return null;
}

function siteFromObj(s: Obj): Obj {
  return {
    name: s.name ?? '',
    origin: s.origin ?? '',
    basePath: s.basePath ?? '',
    stateCode: s.state?.code ?? '',
    stateName: s.state?.name ?? '',
    phoneDisplay: s.phone?.display ?? '',
    phoneE164: s.phone?.e164 ?? '',
    phoneSchema: s.phone?.schema ?? '',
    quoteHref: s.quoteHref ?? '',
    useSiteRating: Boolean(s.useSiteRating),
    trustChecks: (s.trust?.checks ?? []).map((text: string) => ({ text })),
    trustStats: (s.trust?.stats ?? []).map((st: Obj) => ({ value: st.value ?? '', label: st.label ?? '' })),
    projectsText: s.projectsText ?? '',
    region: s.region ?? '',
    licenseState: s.license?.state ?? '',
    licenseNumber: s.license?.number ?? '',
  };
}

function siteToObj(orig: Obj, form: Obj): Obj {
  if (!form || typeof form !== 'object') return orig;
  const out: Obj = {};
  for (const k of Object.keys(orig)) {
    switch (k) {
      case 'name': out.name = pick(form.name, orig.name ?? ''); break;
      case 'origin': out.origin = pick(form.origin, orig.origin ?? ''); break;
      case 'basePath': out.basePath = pick(form.basePath, orig.basePath ?? ''); break;
      case 'state':
        out.state = { code: pick(form.stateCode, orig.state?.code ?? ''), name: pick(form.stateName, orig.state?.name ?? '') };
        break;
      case 'phone':
        out.phone = {
          display: pick(form.phoneDisplay, orig.phone?.display ?? ''),
          e164: pick(form.phoneE164, orig.phone?.e164 ?? ''),
          schema: pick(form.phoneSchema, orig.phone?.schema ?? ''),
        };
        break;
      case 'quoteHref': out.quoteHref = pick(form.quoteHref, orig.quoteHref ?? ''); break;
      case 'useSiteRating': out.useSiteRating = Boolean(form.useSiteRating ?? orig.useSiteRating); break;
      case 'trust':
        out.trust = {
          checks: form.trustChecks === undefined ? (orig.trust?.checks ?? []) : (form.trustChecks ?? []).map((r: Obj) => pick(r?.text, '')),
          stats: form.trustStats === undefined ? (orig.trust?.stats ?? []) : (form.trustStats ?? []).map((r: Obj) => ({ value: pick(r?.value, ''), label: pick(r?.label, '') })),
        };
        break;
      case 'projectsText': out.projectsText = pick(form.projectsText, orig.projectsText ?? ''); break;
      case 'region': out.region = pick(form.region, orig.region ?? ''); break;
      case 'license':
        out.license = { state: pick(form.licenseState, orig.license?.state ?? ''), number: pick(form.licenseNumber, orig.license?.number ?? '') };
        break;
      default: out[k] = orig[k];
    }
  }
  return out;
}

export function sitesFromJson(raw: string): Obj {
  const parsed = JSON.parse(raw) as Obj;
  return {
    main: siteFromObj(parsed.main ?? {}),
    reno: siteFromObj(parsed.reno ?? {}),
  };
}

/** Why the edited settings cannot be published to sites.json, or null. */
export function sitesProblem(source: string, data: Obj): string | null {
  const orig = JSON.parse(source) as Obj;
  for (const key of ['main', 'reno'] as const) {
    const origSite = orig[key] ?? {};
    const site = siteToObj(origSite, data[key]);
    const label = SITE_LABELS[key];

    if (!String(site.name ?? '').trim()) return `${label}: Name (name) cannot be empty.`;
    if (!isHttpsOrigin(String(site.origin ?? ''))) return `${label}: Origin (origin) must be an https:// address, such as https://imkatconstruction.com.`;
    if (String(site.basePath ?? '') !== String(origSite.basePath ?? '')) return `${label}: Base Path (basePath) cannot be changed (it is part of every address).`;

    const phoneWhy = phoneProblem(label, site.phone);
    if (phoneWhy) return phoneWhy;

    if (String(site.license?.state ?? '') !== 'California') return `${label}: License State (licenseState) must be California — IMKAT holds only the California licence.`;
    if (!String(site.license?.number ?? '').trim()) return `${label}: License Number (licenseNumber) cannot be empty.`;
  }
  return null;
}

export function sitesToJson(source: string, data: Obj): { text: string; changed: boolean } {
  const orig = JSON.parse(source) as Obj;
  const next: Obj = {};
  for (const key of Object.keys(orig)) {
    next[key] = key === 'main' || key === 'reno' ? siteToObj(orig[key], data[key]) : orig[key];
  }
  const eol = source.endsWith('\n') ? '\n' : '';
  const text = JSON.stringify(next, null, 1) + eol;
  return { text, changed: text !== source };
}
