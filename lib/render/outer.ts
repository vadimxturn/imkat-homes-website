// Captured HTML pieces are shown inside their own outer element, rendered by React, so no extra wrapper is added
// around them. splitOuter() takes a piece apart into that element and its contents.

export interface OuterElement {
  tag: string;
  attrs: Record<string, string>;
  inner: string;
}

const OPEN = /^\s*<([a-z][a-z0-9]*)\b([^>]*)>/i;
const ATTR = /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
const ENTITY: Record<string, string> = { amp: '&', quot: '"', '#39': "'", lt: '<', gt: '>' };

export function splitOuter(html: string, where: string): OuterElement {
  const open = html.match(OPEN);
  const tag = open?.[1]?.toLowerCase();
  const close = tag && html.trimEnd().toLowerCase().endsWith(`</${tag}>`);
  if (!open || !tag || !close) throw new Error(`${where}: expected one outer element`);
  const body = html.trimEnd();
  return { tag, attrs: parseAttrs(open[2]!), inner: body.slice(open.index! + open[0].length, body.length - tag.length - 3) };
}

/** The attributes of an opening tag's text */
function parseAttrs(text: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  for (const [, name, a, b, c] of text.matchAll(ATTR)) {
    if (name && name !== '/') attrs[name.toLowerCase()] = (a ?? b ?? c ?? '').replace(/&(amp|quot|#39|lt|gt);/g, (_, e: string) => ENTITY[e]!);
  }
  return attrs;
}

/** The attributes of one captured tag without contents, such as <img …>, as React props */
export function tagProps(tag: string, where: string): Record<string, unknown> {
  const open = tag.match(OPEN);
  if (!open) throw new Error(`${where}: expected a tag`);
  return toProps(parseAttrs(open[2]!));
}

/** HTML attributes as React props; style is turned into an object */
export function toProps(attrs: Record<string, string>): Record<string, unknown> {
  const props: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(attrs)) {
    if (name === 'class') props.className = value;
    else if (name === 'for') props.htmlFor = value;
    // React's own spelling: with another one it asks for the full-size photo as well as the smaller copy
    else if (name === 'srcset') props.srcSet = value;
    else if (name === 'fetchpriority') props.fetchPriority = value;
    else if (name === 'style') props.style = Object.fromEntries(value.split(';').filter((d) => d.includes(':')).map((d) => {
      const [k, ...v] = d.split(':');
      const key = k!.trim();
      return [key.startsWith('--') ? key : key.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()), v.join(':').trim()];
    }));
    else props[name] = value;
  }
  return props;
}
