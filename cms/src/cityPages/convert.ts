type Obj = Record<string, any>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === 'object' && !Array.isArray(v);

/** Compare two values the way the database may hand them back: no row ids, empty is absent, key order ignored */
function norm(v: any): any {
  if (v === null || v === undefined || v === '') return undefined;
  if (Array.isArray(v)) return v.map(norm);
  if (isObj(v)) {
    const out: Obj = {};
    for (const k of Object.keys(v).sort()) {
      if (k === 'id') continue;
      const n = norm(v[k]);
      if (n !== undefined) out[k] = n;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return v;
}
export const same = (a: unknown, b: unknown) => JSON.stringify(norm(a)) === JSON.stringify(norm(b));
