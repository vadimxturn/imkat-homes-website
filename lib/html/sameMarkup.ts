// The check that keeps captured HTML and data in step while pages move to data: markup built from the data must equal
// the captured markup, apart from what does not change the page: comments, the spacing around tags, the order of a
// tag's attributes, the case of their names, how a value or text is quoted and escaped, and the "/" that closes an empty tag.
import { decode } from '@/lib/html/elements';

const value = (v: string) => decode(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function tag(open: string): string {
  const m = open.match(/^<([a-zA-Z][\w-]*)([\s\S]*?)\/?>$/);
  if (!m) return open;
  const attrs = [...m[2]!.matchAll(/([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g)]
    .map(([, name, dq, sq]) => {
      const v = dq ?? sq;
      const key = name!.toLowerCase();
      if (v === undefined) return key;
      // a class list's spacing does not matter
      return `${key}="${value(key === 'class' ? v.trim().split(/\s+/).join(' ') : v)}"`;
    })
    .sort();
  return `<${m[1]}${attrs.map((a) => ` ${a}`).join('')}>`;
}

const markup = (html: string) =>
  html
    .replace(/<!--[\s\S]*?-->/g, '')
    // a drawing's shapes may be closed either way
    .replace(/<(path|rect|circle|ellipse|line|polygon|polyline|use|stop)\b([^>]*)\/>/g, '<$1$2></$1>')
    // text: a sign may be written as itself or as its code (" and &quot;)
    .replace(/(^|>)([^<>]*&[^<>]*|[^<>]*"[^<>]*)(?=<|$)/g, (_, end: string, s: string) => end + value(s))
    .replace(/\s*(<[^>]+>)\s*/g, (_, t: string) => (t.startsWith('</') ? t : tag(t)))
    .replace(/\s+/g, ' ')
    .trim();

/** Whether `built` is the captured markup, in the sense above */
export const isSameMarkup = (builtHtml: string, capturedHtml: string) => markup(builtHtml) === markup(capturedHtml);

/** Stops the build, naming `where` and the first difference, when `built` is not the captured markup */
export function sameMarkup(builtHtml: string, capturedHtml: string, where: string): void {
  const [built, captured] = [markup(builtHtml), markup(capturedHtml)];
  if (built === captured) return;
  let i = 0;
  while (built[i] === captured[i]) i++;
  throw new Error(`${where}: the data does not draw the captured markup again (first difference at ${i}: "${captured.slice(i, i + 80)}" vs "${built.slice(i, i + 80)}")`);
}
