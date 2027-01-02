// Refuses robots and repeated sends before a lead is forwarded (app/api/lead/route.js). The page shows its usual
// "please call" message for every refusal. When in doubt a lead passes: a lost customer costs more than a spam message.
import type { LeadBody } from './leadBody';

/** The trap: a field people never see (`initForms` in public/wp/js/app.js adds it). Never forwarded. */
const TRAP = 'reference_link';

const MAX_VALUE = 20_000; // characters; about ten pages of text
const MAX_TOTAL = 100_000;
const MAX_FIELDS = 100;

const LIMIT = 10;
const WINDOW = 10 * 60 * 1000;
const MAX_VISITORS = 5000;

// Names of the contact fields on the site: email, emailggs, 1email; phone, phoneggs, 2phone; and field_d2cf403, the
// phone field of the job application and the seminar page.
const CONTACT = /mail|phone|^field_d2cf403$/i;
// Sent by the page itself, so they do not count as something the visitor filled in.
const AUTOMATIC = /^(form|page|page_url|tracking|popup|utm_\w+|gclid|fbclid|turnx_vid|lead_journey|\w+_touch_source)$/;

export interface Refusal {
  status: number;
  /** For the log: never holds anything the visitor sent */
  reason: string;
  retryAfter?: number;
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
const isEmail = (value: string) => value.length <= 320 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isPhone = (value: string) => value.length <= 100 && value.replace(/\D/g, '').length >= 7;

/** Checks what was sent. `lead` is the body without the trap field: exactly what the form held. */
export function checkLead(body: LeadBody): { lead: LeadBody; refusal?: Refusal } {
  const { [TRAP]: trap, ...lead } = body;
  // A page opened before this check existed sends no trap field; that is fine.
  if (trap !== undefined && trap !== '') return { lead, refusal: { status: 400, reason: 'trap field filled' } };

  const entries = Object.entries(lead);
  let total = 0;
  for (const [key, value] of entries) {
    const length = typeof value === 'string' ? value.length : 0; // files have their own limit in leadBody.ts
    total += key.length + length;
    if (length > MAX_VALUE || total > MAX_TOTAL) return { lead, refusal: { status: 422, reason: 'too long' } };
  }
  if (entries.length > MAX_FIELDS) return { lead, refusal: { status: 422, reason: 'too many fields' } };

  if (!entries.some(([key, value]) => !AUTOMATIC.test(key) && (typeof value === 'string' ? text(value) : value))) {
    return { lead, refusal: { status: 422, reason: 'empty' } };
  }
  const contacts = entries.filter(([key]) => CONTACT.test(key)).map(([, value]) => text(value));
  if (contacts.length && !contacts.some((value) => isEmail(value) || isPhone(value))) {
    return { lead, refusal: { status: 422, reason: 'no valid email or phone' } };
  }
  return { lead };
}

// Best effort only: Vercel runs several copies of the server, each with its own memory, and starts new ones at any
// time, so a robot can get more than LIMIT through. A real limit is a rate limit rule in the Vercel Firewall.
const visits = new Map<string, number[]>();

/** Counts this send for the visitor's address and refuses it after LIMIT in WINDOW. */
export function checkRepeats(forwardedFor: string | null, now = Date.now()): Refusal | undefined {
  const ip = forwardedFor?.split(',')[0]?.trim();
  if (!ip) return; // never put all visitors without an address in one group
  // One IPv6 connection owns a whole /64 (the first four groups) and can change address at will.
  const visitor = ip.includes(':') && !ip.includes('.') ? ip.split(':').slice(0, 4).join(':') : ip;

  const recent = (visits.get(visitor) ?? []).filter((time) => now - time < WINDOW);
  const [oldest] = recent;
  if (oldest !== undefined && recent.length >= LIMIT) {
    return { status: 429, reason: 'too many sends', retryAfter: Math.ceil((oldest + WINDOW - now) / 1000) };
  }
  recent.push(now);
  visits.delete(visitor); // so the Map stays in order of the last send, oldest first
  visits.set(visitor, recent);
  for (const [key, times] of visits) {
    if (visits.size <= MAX_VISITORS && now - (times.at(-1) ?? 0) < WINDOW) break;
    visits.delete(key);
  }
}
