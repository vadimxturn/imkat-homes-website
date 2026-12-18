// Convert and byte-for-byte round-trip helpers for:
//   content/cms/import-projects-{main,reno}.json
//   content/cms/import-events-{main,reno}.json
//   content/extra/model-styles.json

export const PROJECT_FILES = {
  main: 'content/cms/import-projects-main.json',
  reno: 'content/cms/import-projects-reno.json',
} as const;

export const EVENT_FILES = {
  main: 'content/cms/import-events-main.json',
  reno: 'content/cms/import-events-reno.json',
} as const;

export const MODEL_STYLES_FILE = 'content/extra/model-styles.json';

type Obj = Record<string, any>;

/** Format JSON like Python's default json.dumps(..., ensure_ascii=True/False) with ": " and ", " */
export function pyJsonStringify(val: unknown): string {
  if (val === null || typeof val !== 'object') return JSON.stringify(val);
  if (Array.isArray(val)) return '[' + val.map(pyJsonStringify).join(', ') + ']';
  const entries = Object.entries(val as Obj).map(([k, v]) => `${JSON.stringify(k)}: ${pyJsonStringify(v)}`);
  return '{' + entries.join(', ') + '}';
}

export function listItemFromEdit(orig: Obj, edit: Obj, fields: string[]): Obj {
  const out: Obj = {};
  for (const k of Object.keys(orig)) {
    // an empty field is null in some files and '' in the database: not an edit
    if (fields.includes(k) && k in edit && edit[k] !== undefined && (edit[k] ?? '') !== (orig[k] ?? '')) {
      out[k] = edit[k];
    } else {
      out[k] = orig[k];
    }
  }
  return out;
}

export function updateListJson(
  source: string,
  slug: string,
  updater: (orig: Obj) => Obj,
): { text: string; changed: boolean } {
  const arr = JSON.parse(source) as Obj[];
  const next = arr.map((item) => (item.slug === slug ? updater(item) : item));
  const eol = source.endsWith('\n') ? '\n' : '';
  const candidate = (source.includes('\n') ? JSON.stringify(next, null, 2) : pyJsonStringify(next)) + eol;
  if (JSON.stringify(next) === JSON.stringify(arr)) {
    return { text: source, changed: false };
  }
  return { text: candidate, changed: candidate !== source };
}

export function modelStyleFromEntry(slug: string, val: Obj) {
  const mode = Array.isArray(val.keep) ? 'keep' : 'swap';
  const styles = (val.keep ?? val.swap ?? []).map((style: string) => ({ style }));
  return { slug, mode, styles };
}

export function modelStylesJsonFromEdit(
  source: string,
  slug: string,
  mode: 'keep' | 'swap',
  styles: Array<{ style?: string | null }>,
): { text: string; changed: boolean } {
  const obj = JSON.parse(source) as Obj;
  const list = styles.map((s) => s.style).filter(Boolean) as string[];
  const next: Obj = {};
  for (const k of Object.keys(obj)) {
    if (k === slug) {
      next[k] = { [mode]: list };
    } else {
      next[k] = obj[k];
    }
  }
  if (!(slug in next)) next[slug] = { [mode]: list };
  if (JSON.stringify(next) === JSON.stringify(obj)) return { text: source, changed: false };
  const eol = source.endsWith('\n') ? '\n' : '';
  const lines = ['{'];
  const keys = Object.keys(next);
  keys.forEach((k, i) => {
    const comma = i < keys.length - 1 ? ',' : '';
    const v = next[k];
    const valStr = typeof v === 'string' ? JSON.stringify(v) : pyJsonStringify(v);
    lines.push(`  ${JSON.stringify(k)}: ${valStr}${comma}`);
  });
  lines.push('}');
  return { text: lines.join('\n') + eol, changed: true };
}
