// Checks for content read from JSON files. A missing or empty field stops the build with the file, the entry and the
// field named, so a broken entry never reaches a live page.

export class ContentError extends Error {
  override name = 'ContentError';
}

type Entry = Record<string, unknown>;

export function text(entry: Entry, key: string, where: string): string {
  const value = entry[key];
  if (typeof value !== 'string' || !value.trim()) throw new ContentError(`${where}: "${key}" must be a non-empty text`);
  return value.trim();
}

export function optionalText(entry: Entry, key: string, where: string): string | undefined {
  const value = entry[key];
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value !== 'string') throw new ContentError(`${where}: "${key}" must be a text`);
  return value.trim();
}

export function num(entry: Entry, key: string, where: string): number {
  const value = entry[key];
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new ContentError(`${where}: "${key}" must be a number`);
  return value;
}

export function list<T>(entry: Entry, key: string, where: string, item: (value: unknown, at: string) => T): T[] {
  const value = entry[key];
  if (!Array.isArray(value)) throw new ContentError(`${where}: "${key}" must be a list`);
  return value.map((v, i) => item(v, `${where}.${key}[${i}]`));
}

export function record(value: unknown, where: string): Entry {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new ContentError(`${where} must be an object`);
  return value as Entry;
}

export const textItem = (value: unknown, at: string): string => {
  if (typeof value !== 'string' || !value.trim()) throw new ContentError(`${at} must be a non-empty text`);
  return value.trim();
};

/** A page address: starts and ends with "/" and holds nothing a link could be abused with. */
export function pagePath(value: unknown, at: string): `/${string}` {
  if (typeof value !== 'string' || !/^\/(?:[a-z0-9-]+\/)*$/.test(value)) throw new ContentError(`${at}: "${String(value)}" is not a page address`);
  return value as `/${string}`;
}
