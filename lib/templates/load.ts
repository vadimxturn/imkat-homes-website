// Reads one variant of a page template (content/templates/<type>.json) and checks it once: every section type must be
// known and fill its required fields, and Reno text must already follow the Nevada copy rules.
import { nevadaText } from '@/lib/text/nevada';

export interface LoadedTemplate<S> {
  sections: S[];
  /** The page whose captured shared blocks the variant reuses, when it names one */
  sharedFrom?: string;
}

const at = (value: unknown, path: string): unknown =>
  path.split('.').reduce<unknown>((v, k) => (v && typeof v === 'object' ? (v as Record<string, unknown>)[k] : undefined), value);

// A line the Nevada rules would change (a Nevada licence claim, the California phone number) stops the build, so it is
// corrected in the file instead of on the way out
function nevadaOnly(value: unknown, where: string): void {
  if (typeof value === 'string') {
    const fixed = nevadaText(value);
    if (fixed !== value) throw new Error(`${where}: "${value}" breaks the Nevada copy rules (lib/renoCopy.js); write "${fixed}"`);
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) nevadaOnly(v, `${where}.${k}`);
  }
}

export function loadTemplate<S extends { type: string }>(
  file: string,
  config: unknown,
  variant: string,
  required: Record<S['type'], string[]>,
  { nevada = false }: { nevada?: boolean } = {},
): LoadedTemplate<S> {
  const entry = at(config, variant) as { sections?: unknown[]; sharedFrom?: unknown } | undefined;
  if (!entry?.sections?.length) throw new Error(`${file}: no sections for "${variant}"`);
  const sections = entry.sections.map((section, i) => {
    const where = `${file} ${variant}.sections[${i}]`;
    const type = at(section, 'type') as S['type'];
    const fields = (required as Record<string, string[]>)[type];
    if (!fields) throw new Error(`${where}: unknown section type "${String(type)}"`);
    for (const field of fields) {
      const value = at(section, field);
      if (typeof value !== 'string' || !value.trim()) throw new Error(`${where} (${type}): "${field}" must be a non-empty text`);
    }
    return section as S;
  });
  if (nevada) nevadaOnly(sections, `${file} ${variant}`);
  const sharedFrom = typeof entry.sharedFrom === 'string' ? entry.sharedFrom : undefined;
  return { sections, sharedFrom };
}
