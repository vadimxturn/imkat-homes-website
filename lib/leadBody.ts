// Reads what a form sent. Forms with a file (the job application) send multipart data; all others send JSON.
// The file travels inside the lead as { name, type, size, base64 }, so one webhook call carries everything.
const MAX_FILE = 3 * 1024 * 1024; // Vercel rejects requests over 4.5 MB, and base64 adds a third
const ALLOWED = /\.(pdf|docx?|rtf|txt|odt|pages|jpe?g|png)$/i;

/** A file sent with a form, carried inside the lead. */
export interface LeadFile {
  name: string;
  type: string;
  size: number;
  base64: string;
}

/** The fields of a form. Repeated fields (checkbox groups) are joined with ", ". */
export type LeadBody = Record<string, unknown>;

export type LeadResult = { body: LeadBody; error?: undefined; status?: undefined } | { body?: undefined; error: string; status: number };

export async function readLead(req: Request): Promise<LeadResult> {
  if (!/^multipart\/form-data/i.test(req.headers.get('content-type') || '')) {
    try {
      const body: unknown = await req.json();
      // The forms send only text, so anything else does not come from the website.
      if (body && typeof body === 'object' && !Array.isArray(body) && Object.values(body).every((value) => typeof value === 'string')) {
        return { body: body as LeadBody };
      }
    } catch {}
    return { error: 'Invalid JSON', status: 400 };
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return { error: 'Invalid form data', status: 400 };
  }
  const body: Record<string, string | LeadFile> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === 'string') {
      body[key] = body[key] ? `${body[key]}, ${value}` : value;
      continue;
    }
    if (!value.size) continue;
    if (!ALLOWED.test(value.name)) return { error: 'Please attach a PDF, Word or image file.', status: 415 };
    if (value.size > MAX_FILE) return { error: 'The file is too large. Please attach one under 3 MB.', status: 413 };
    body[key] = { name: value.name, type: value.type, size: value.size, base64: Buffer.from(await value.arrayBuffer()).toString('base64') };
  }
  return { body };
}
