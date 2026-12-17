// Convert content/settings/sites.json <-> SiteSettings global fields, preserving key order byte-for-byte.
export const SITES_FILE = 'content/settings/sites.json';

type Obj = Record<string, any>;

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
      case 'name': out.name = form.name ?? orig.name; break;
      case 'origin': out.origin = form.origin ?? orig.origin; break;
      case 'basePath': out.basePath = form.basePath ?? orig.basePath; break;
      case 'state':
        out.state = { code: form.stateCode ?? orig.state?.code ?? '', name: form.stateName ?? orig.state?.name ?? '' };
        break;
      case 'phone':
        out.phone = {
          display: form.phoneDisplay ?? orig.phone?.display ?? '',
          e164: form.phoneE164 ?? orig.phone?.e164 ?? '',
          schema: form.phoneSchema ?? orig.phone?.schema ?? '',
        };
        break;
      case 'quoteHref': out.quoteHref = form.quoteHref ?? orig.quoteHref; break;
      case 'useSiteRating': out.useSiteRating = Boolean(form.useSiteRating ?? orig.useSiteRating); break;
      case 'trust':
        out.trust = {
          checks: (form.trustChecks ?? []).map((r: Obj) => r.text ?? ''),
          stats: (form.trustStats ?? []).map((r: Obj) => ({ value: r.value ?? '', label: r.label ?? '' })),
        };
        break;
      case 'projectsText': out.projectsText = form.projectsText ?? orig.projectsText; break;
      case 'region': out.region = form.region ?? orig.region; break;
      case 'license':
        out.license = { state: form.licenseState ?? orig.license?.state ?? '', number: form.licenseNumber ?? orig.license?.number ?? '' };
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
