// Reading captured WordPress HTML: whole elements found by their Elementor id or by an opening tag, with nested
// elements of the same kind counted, so the right closing tag is found.

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

/** The element that starts at `start` (an index of "<tag"), up to and including its own closing tag (or the tag
 *  alone, for an element that has none, such as <input>) */
export function elementAt(html: string, start: number): string | undefined {
  const tag = html.slice(start + 1).match(/^[a-z][a-z0-9]*/i)?.[0];
  if (!tag) return undefined;
  if (VOID.has(tag.toLowerCase())) {
    const end = html.indexOf('>', start);
    return end < 0 ? undefined : html.slice(start, end + 1);
  }
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
  re.lastIndex = start;
  let depth = 0;
  for (let m: RegExpExecArray | null; (m = re.exec(html)); ) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return html.slice(start, re.lastIndex);
  }
  return undefined;
}

/** The element with this Elementor data-id */
export function byDataId(html: string, id: string): string | undefined {
  const at = html.indexOf(`data-id="${id}"`);
  if (at < 0) return undefined;
  return elementAt(html, html.lastIndexOf('<', at));
}

/** The first element whose opening tag matches `opening` (a regular expression for the whole opening tag) */
export function byOpening(html: string, opening: RegExp): string | undefined {
  const at = html.search(opening);
  return at < 0 ? undefined : elementAt(html, at);
}

/** What is between an element's opening and closing tag */
export function inner(element: string): string {
  return element.slice(element.indexOf('>') + 1, element.lastIndexOf('</'));
}

/** One attribute of the first tag in `tag` */
export function attr(tag: string, name: string): string | undefined {
  const open = tag.match(/^\s*<[^>]*>/)?.[0] ?? tag;
  const m = open.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`));
  return m ? (m[1] ?? m[2]) : undefined;
}

const ENTITY: Record<string, string> = { amp: '&', quot: '"', '#39': "'", '#039': "'", lt: '<', gt: '>', nbsp: '\u00a0', '#8217': '’', '#8211': '–', '#8212': '—' };
/** Entities decoded, nothing else changed (an attribute's value as the browser reads it) */
export function decode(text: string): string {
  return text.replace(/&(#?\w+);/g, (all, e: string) => ENTITY[e] ?? all);
}

/** Text of a piece of HTML: tags removed, entities decoded, spaces collapsed */
export function plain(html: string): string {
  return decode(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}
