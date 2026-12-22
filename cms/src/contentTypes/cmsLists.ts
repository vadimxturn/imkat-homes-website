// Writing content files back as they were: Python's spacing, and one entry with only its changed values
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
